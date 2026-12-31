"use client";
import { ShoppingCart } from "lucide-react";
import { addToCart } from "@/lib/cart";
export function AddToCart({ slug, title, priceToman }: { slug: string; title: string; priceToman: number }) {
  return (
    <button type="button" className="btn btn-primary flex-1"
      onClick={() => { addToCart({ slug, title, priceToman }); window.location.href = "/cart"; }}>
      <ShoppingCart className="h-4 w-4" aria-hidden="true" /> افزودن به سبد و خرید
    </button>
  );
}
