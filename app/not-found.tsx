import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductArt } from "@/components/ProductArt";

export default function NotFound() {
  return (
    <div className="container-page py-16 md:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="num text-2xs font-semibold tracking-[0.12em] text-accent">خطای ۴۰۴</p>
          <h1 className="mt-3 text-display font-extrabold">این صفحه پیدا نشد</h1>
          <p className="mt-4 max-w-md text-sm leading-8 text-muted">
            ممکن است آدرس تغییر کرده باشد یا محصول از کاتالوگ حذف شده باشد. از فهرست محصولات شروع کن؛
            همه مدل‌های موجود آنجا با قیمت آمده‌اند.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/inverter" className="btn btn-primary">
              فهرست اینورترها
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/" className="btn btn-outline">
              صفحه اصلی
            </Link>
          </div>
        </div>
        <div className="rounded-[var(--radius-card)] bg-paper p-8">
          <ProductArt
            category="inverter"
            accent="#0b6b4f"
            className="mx-auto h-auto w-full max-w-[18rem] mix-blend-multiply"
          />
          <p className="gallery-label mt-2">
            <span>اینورتر هیبریدی · نمونه ویترین</span>
          </p>
        </div>
      </div>
    </div>
  );
}
