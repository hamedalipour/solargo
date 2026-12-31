"use client";
import { useEffect, useState } from "react";
import { cartTotal, readCart, type CartItem } from "@/lib/cart";
import { formatToman } from "@/lib/format";
const API = process.env.NEXT_PUBLIC_PAYMENT_API_URL || "";
export default function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [gateway, setGateway] = useState<"zarinpal" | "torobpay">("zarinpal");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => setItems(readCart()), []);
  const total = cartTotal(items);
  async function pay(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(""); setBusy(true);
    const f = new FormData(e.currentTarget);
    try {
      if (!API) throw new Error("درگاه پرداخت هنوز فعال نشده؛ برای خرید تماس بگیرید.");
      const res = await fetch(`${API}/api/payment/create`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gateway, items: items.map(i => ({ slug: i.slug, qty: i.qty })),
          customer: { name: f.get("name"), mobile: f.get("mobile"), province: f.get("province"),
            city: f.get("city"), address: f.get("address"), postalCode: f.get("postalCode") } }),
      });
      const data = await res.json();
      if (!data.ok || !data.url) throw new Error(data.message || "ایجاد پرداخت ناموفق بود.");
      window.location.href = data.url;
    } catch (err) { setError(err instanceof Error ? err.message : "خطا"); setBusy(false); }
  }
  const input = "w-full rounded-[var(--radius-tile)] border border-line bg-canvas px-3 py-2.5";
  return (
    <div className="container-page py-10">
      <h1 className="text-h2 font-extrabold">تسویه و پرداخت</h1>
      <p className="num mt-3 font-bold">مبلغ قابل پرداخت: {formatToman(total)}</p>
      <form onSubmit={pay} className="mt-6 grid max-w-2xl gap-3 sm:grid-cols-2">
        <input name="name" required placeholder="نام و نام خانوادگی" className={input} />
        <input name="mobile" required inputMode="tel" placeholder="شماره موبایل" className={input} />
        <input name="province" required placeholder="استان" className={input} />
        <input name="city" required placeholder="شهر" className={input} />
        <input name="address" required placeholder="آدرس کامل" className={`${input} sm:col-span-2`} />
        <input name="postalCode" required inputMode="numeric" placeholder="کد پستی" className={input} />
        <fieldset className="grid gap-2 sm:col-span-2">
          <legend className="mb-1 font-bold">روش پرداخت</legend>
          <label className="flex items-center gap-2 rounded-[var(--radius-tile)] border border-line p-3">
            <input type="radio" name="gateway" checked={gateway==="zarinpal"} onChange={() => setGateway("zarinpal")} />
            پرداخت نقدی با زرین‌پال
          </label>
          <label className="flex items-center gap-2 rounded-[var(--radius-tile)] border border-line p-3">
            <input type="radio" name="gateway" checked={gateway==="torobpay"} onChange={() => setGateway("torobpay")} />
            خرید اقساطی با ترب‌پی (۴ قسط)
          </label>
        </fieldset>
        {error && <p className="text-warm sm:col-span-2">{error}</p>}
        <button disabled={busy || items.length===0} className="btn btn-primary sm:col-span-2">
          {busy ? "در حال اتصال به درگاه…" : "پرداخت"}
        </button>
      </form>
    </div>
  );
}
