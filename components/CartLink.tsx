"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ShoppingCart } from "lucide-react";
import { readCart } from "@/lib/cart";
export function CartLink() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const update = () => setCount(readCart().reduce((s, i) => s + i.qty, 0));
    update();
    window.addEventListener("met-cart-change", update);
    return () => window.removeEventListener("met-cart-change", update);
  }, []);
  return (
    <Link href="/cart" className="relative inline-flex items-center gap-1.5 text-sm font-bold" aria-label="سبد خرید">
      <ShoppingCart className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">سبد خرید</span>
      {count > 0 && <span className="num absolute -top-2 -start-2 rounded-full bg-accent px-1.5 text-2xs text-white">{count}</span>}
    </Link>
  );
}
