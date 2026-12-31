"use client";
import Link from "next/link";
import { useEffect } from "react";
import { writeCart } from "@/lib/cart";
export default function ResultPage() {
  const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
  const ok = params?.get("status") === "success";
  useEffect(() => { if (ok) writeCart([]); }, [ok]);
  return (
    <div className="container-page py-16 text-center">
      <h1 className="text-h2 font-extrabold">{ok ? "پرداخت موفق بود ✅" : "پرداخت انجام نشد"}</h1>
      {params?.get("ref") && <p className="num mt-3">کد پیگیری: {params.get("ref")}</p>}
      <Link href="/" className="btn btn-primary mt-6 inline-flex">بازگشت به صفحه اصلی</Link>
    </div>
  );
}
