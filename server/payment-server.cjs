'use strict';
// سرور پرداخت ماندگار انرژی تابان (MET): زرین‌پال + ترب‌پی + فید ترب
// اجرا: node server/payment-server.cjs  (متغیرها در .env.example)
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { createTorobPayClient } = require('./torobpay.cjs');

const PORT = Number(process.env.PORT || 8787);
const SITE_URL = (process.env.SITE_URL || 'https://hamedalipour.github.io/solargo').replace(/\/+$/, '');
const API_URL = (process.env.API_PUBLIC_URL || `http://localhost:${PORT}`).replace(/\/+$/, '');
const products = JSON.parse(fs.readFileSync(path.join(__dirname, 'products.json'), 'utf8'));
const ordersFile = path.join(__dirname, 'orders.json');
const readOrders = () => { try { return JSON.parse(fs.readFileSync(ordersFile, 'utf8')); } catch { return []; } };
const saveOrders = (o) => fs.writeFileSync(ordersFile, JSON.stringify(o, null, 2));

const zarinpalBase = () => process.env.ZARINPAL_SANDBOX === 'true'
  ? 'https://sandbox.zarinpal.com' : 'https://payment.zarinpal.com';
const torobpayConfigured = () => Boolean(process.env.TOROBPAY_USERNAME && process.env.TOROBPAY_PASSWORD
  && process.env.TOROBPAY_CLIENT_ID && process.env.TOROBPAY_CLIENT_SECRET);
const torobpay = () => createTorobPayClient({
  baseUrl: process.env.TOROBPAY_BASE_URL,
  credentials: { clientId: process.env.TOROBPAY_CLIENT_ID, clientSecret: process.env.TOROBPAY_CLIENT_SECRET,
    username: process.env.TOROBPAY_USERNAME, password: process.env.TOROBPAY_PASSWORD },
});

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': process.env.CORS_ORIGIN || '*',
    'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS' });
  res.end(JSON.stringify(body));
}
const readBody = (req) => new Promise((resolve) => {
  let d = ''; req.on('data', (c) => { d += c; }); req.on('end', () => {
    try { resolve(JSON.parse(d || '{}')); } catch { resolve({}); } });
});

async function createPayment(req, res) {
  const { gateway, items, customer } = await readBody(req);
  if (!Array.isArray(items) || !items.length || !customer?.mobile)
    return send(res, 400, { ok: false, message: 'اطلاعات سفارش کامل نیست.' });
  const priced = [];
  for (const item of items) {
    const p = products.find((x) => x.slug === item.slug);
    if (!p || !p.inStock) return send(res, 400, { ok: false, message: 'محصولی ناموجود در سبد است.' });
    priced.push({ ...p, qty: Math.max(1, Number(item.qty) || 1) });
  }
  const total = priced.reduce((s, i) => s + i.priceToman * i.qty, 0);
  const order = { id: crypto.randomUUID(), tracking: 'MET-' + Date.now(), gateway,
    items: priced, total, customer, status: 'pending', createdAt: new Date().toISOString() };
  const orders = readOrders(); orders.push(order); saveOrders(orders);
  try {
    if (gateway === 'zarinpal') {
      if (!process.env.ZARINPAL_MERCHANT_ID) throw new Error('زرین‌پال هنوز فعال نشده است.');
      const r = await fetch(`${zarinpalBase()}/pg/v4/payment/request.json`, { method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ merchant_id: process.env.ZARINPAL_MERCHANT_ID, amount: total,
          currency: 'IRT', description: `سفارش ${order.tracking} ماندگار انرژی تابان`,
          callback_url: `${API_URL}/api/payment/zarinpal/callback?order=${order.id}`,
          metadata: { mobile: customer.mobile, order_id: order.tracking } }) });
      const j = await r.json();
      if (j?.data?.code !== 100) throw new Error('درخواست پرداخت زرین‌پال ناموفق بود.');
      order.authority = j.data.authority; saveOrders(orders);
      return send(res, 200, { ok: true, url: `${zarinpalBase()}/pg/StartPay/${j.data.authority}` });
    }
    if (gateway === 'torobpay') {
      if (!torobpayConfigured()) throw new Error('ترب‌پی هنوز فعال نشده است.');
      const result = await torobpay().createPayment({
        amount: total * 10, paymentMethodTypeDto: 'ONLINE_CREDIT',
        returnURL: `${API_URL}/api/payment/torobpay/callback?order=${order.id}`,
        transactionId: order.tracking, customer_full_name: customer.name || '',
        address: customer.address || '', postalCode: customer.postalCode || '',
        city: customer.city || '', province: customer.province || '',
        registration_phone_number: customer.mobile,
        cartList: [{ cartId: order.id, totalAmount: total * 10, shippingAmount: 0,
          taxAmount: 0, isTaxIncluded: false, isShipmentIncluded: true,
          cartItems: priced.map((i) => ({ id: i.slug, count: i.qty, name: i.title,
            category: i.category, amount: i.priceToman * i.qty * 10, commissionType: '0' })) }],
      });
      if (!result.ok || !result.paymentPageUrl) throw new Error('ایجاد پرداخت ترب‌پی ناموفق بود.');
      order.paymentToken = String(result.paymentToken); saveOrders(orders);
      return send(res, 200, { ok: true, url: result.paymentPageUrl });
    }
    return send(res, 400, { ok: false, message: 'درگاه نامعتبر است.' });
  } catch (e) {
    order.status = 'failed'; saveOrders(orders);
    return send(res, 200, { ok: false, message: e.message });
  }
}

async function zarinpalCallback(url, res) {
  const orders = readOrders();
  const order = orders.find((o) => o.id === url.searchParams.get('order'));
  const authority = url.searchParams.get('Authority');
  let ok = false, ref = '';
  if (order && url.searchParams.get('Status') === 'OK' && authority === order.authority) {
    const r = await fetch(`${zarinpalBase()}/pg/v4/payment/verify.json`, { method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ merchant_id: process.env.ZARINPAL_MERCHANT_ID,
        amount: order.total * 10, authority }) });
    const j = await r.json();
    ok = j?.data?.code === 100 || j?.data?.code === 101;
    ref = j?.data?.ref_id ? String(j.data.ref_id) : '';
    order.status = ok ? 'paid' : 'failed'; order.refId = ref; saveOrders(orders);
  }
  res.writeHead(302, { Location: `${SITE_URL}/checkout/result/?status=${ok ? 'success' : 'failed'}&ref=${ref}` });
  res.end();
}

async function torobpayCallback(url, res) {
  const orders = readOrders();
  const order = orders.find((o) => o.id === url.searchParams.get('order'));
  let ok = false;
  if (order?.paymentToken) {
    const client = torobpay();
    const verified = await client.verify(order.paymentToken);
    if (verified.ok) { const settled = await client.settle(order.paymentToken); ok = settled.ok; }
    order.status = ok ? 'paid' : 'failed'; saveOrders(orders);
  }
  res.writeHead(302, { Location: `${SITE_URL}/checkout/result/?status=${ok ? 'success' : 'failed'}&ref=${order?.tracking || ''}` });
  res.end();
}

// فید محصولات ترب (Torob API v3)
async function torobFeed(req, res) {
  const body = await readBody(req);
  if (!body.sort) return send(res, 400, { error: 'sort parameter is not provided' });
  const list = products.filter((p) => p.inStock).map((p) => ({
    page_unique: p.slug, page_url: `${SITE_URL}/product/${p.slug}/`, title: p.title,
    current_price: p.priceToman, availability: 'instock', category_name: p.category,
    image_links: p.image ? [`${SITE_URL}${p.image}`] : [],
    installment_providers: torobpayConfigured() ? ['torobpay'] : null,
  }));
  return send(res, 200, { count: list.length, products: list });
}

http.createServer(async (req, res) => {
  const url = new URL(req.url, API_URL);
  if (req.method === 'OPTIONS') return send(res, 200, {});
  if (url.pathname === '/health') return send(res, 200, { ok: true,
    zarinpal: Boolean(process.env.ZARINPAL_MERCHANT_ID), torobpay: torobpayConfigured() });
  if (req.method === 'POST' && url.pathname === '/api/payment/create') return createPayment(req, res);
  if (url.pathname === '/api/payment/zarinpal/callback') return zarinpalCallback(url, res);
  if (url.pathname === '/api/payment/torobpay/callback') return torobpayCallback(url, res);
  if (req.method === 'POST' && url.pathname.startsWith('/torob_api/v3/products')) return torobFeed(req, res);
  return send(res, 404, { ok: false });
}).listen(PORT, () => console.log(`payment server on ${PORT}`));
