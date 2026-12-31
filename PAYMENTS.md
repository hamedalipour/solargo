# پرداخت زرین‌پال و ترب‌پی — ماندگار انرژی تابان (MET)

سایت روی GitHub Pages استاتیک است؛ پرداخت به سرور نیاز دارد:
1. `server/` را روی یک هاست Node اجرا کنید: `node server/payment-server.cjs`
2. متغیرهای `.env.example` را روی سرور تنظیم کنید (مرچنت زرین‌پال + اطلاعات ترب‌پی از پنل ترب).
3. هنگام بیلد سایت `NEXT_PUBLIC_PAYMENT_API_URL` را آدرس همان سرور بگذارید.
4. فید ترب: `POST {API}/torob_api/v3/products` با بدنه `{"page":1,"sort":"date_added_desc"}`.
5. بعد از تغییر قیمت/موجودی: `npx tsx scripts/export-products.ts` و سرور را ری‌استارت کنید.
سفارش‌ها در `server/orders.json` ذخیره می‌شوند.
