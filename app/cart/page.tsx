"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { cartTotal, readCart, writeCart, type CartItem } from "@/lib/cart";
import { formatToman } from "@/lib/format";
export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => setItems(readCart()), []);
  const update = (next: CartItem[]) => { setItems(next); writeCart(next); };
  return (
    <div className="container-page py-10">
      <h1 className="text-h2 font-extrabold">سبد خرید</h1>
      {items.length === 0 ? <p className="mt-6 text-muted">سبد خرید خالی است.</p> : (
        <>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {items.map((i) => (
              <li key={i.slug} className="flex flex-wrap items-center gap-3 py-4">
                <span className="flex-1 font-semibold">{i.title}</span>
                <span className="flex items-center gap-2">
                  <button className="btn btn-outline px-3" onClick={() => update(items.map(x => x.slug===i.slug?{...x,qty:Math.max(1,x.qty-1)}:x))}>−</button>
                  <span className="num">{i.qty}</span>
                  <button className="btn btn-outline px-3" onClick={() => update(items.map(x => x.slug===i.slug?{...x,qty:x.qty+1}:x))}>+</button>
                </span>
                <span className="num font-bold">{formatToman(i.priceToman * i.qty)}</span>
                <button className="text-sm text-warm" onClick={() => update(items.filter(x => x.slug!==i.slug))}>حذف</button>
              </li>
            ))}
          </ul>
          <p className="num mt-6 text-lg font-extrabold">جمع: {formatToman(cartTotal(items))}</p>
          <Link href="/checkout" className="btn btn-primary mt-4 inline-flex">ادامه و پرداخت</Link>
        </>
      )}
    </div>
  );
}
