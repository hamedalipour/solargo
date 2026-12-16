import Link from "next/link";
import { Ruler, Sun } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductCard";
import { panelProducts } from "@/lib/catalog";
import { formatNumber, formatToman } from "@/lib/format";
import { breadcrumbJsonLd, itemListJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "خرید پنل خورشیدی با قیمت روز",
  description:
    "پنل خورشیدی مونوکریستال از لانگی، جی‌ای سولار، ترینا و کانادین سولار با توان ۴۳۰ تا ۷۲۵ وات، راندمان تا ۲۳٫۳ درصد، گارانتی ۲۵ ساله توان و قیمت تومانی.",
  path: "/panel",
});

export default function PanelPage() {
  const products = [...panelProducts].sort((a, b) => a.panelPowerW! - b.panelPowerW!);
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "پنل خورشیدی", path: "/panel" },
  ];
  const pricePerWatt = products.map((product) => product.priceToman / (product.panelPowerW ?? 1));

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd
        data={[breadcrumbJsonLd(breadcrumbs), itemListJsonLd(products, "پنل‌های خورشیدی موجود")]}
      />
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow={`${formatNumber(products.length)} مدل · N-type و TOPCon`}
        title="خرید پنل خورشیدی با قیمت روز"
        lede={
          <>
            پنل‌های موجود از {formatNumber(Math.min(...products.map((product) => product.panelPowerW ?? 0)))} تا{" "}
            {formatNumber(Math.max(...products.map((product) => product.panelPowerW ?? 0)))} وات با گارانتی
            توان ۲۵ ساله. قیمت هر وات بین{" "}
            <span className="num text-ink">{formatNumber(Math.min(...pricePerWatt))}</span> تا{" "}
            <span className="num text-ink">{formatNumber(Math.max(...pricePerWatt))}</span> تومان است و
            ابعاد ماژول در انتخاب مهم‌تر از چیزی است که به نظر می‌رسد.
          </>
        }
        aside={
          <dl className="flex gap-8 border-s border-line ps-6">
            <div>
              <dt className="text-2xs text-muted">بازه توان</dt>
              <dd className="num mt-1 text-lg font-extrabold text-heading">
                {formatNumber(Math.min(...products.map((product) => product.panelPowerW ?? 0)))}–
                {formatNumber(Math.max(...products.map((product) => product.panelPowerW ?? 0)))} وات
              </dd>
            </div>
            <div>
              <dt className="text-2xs text-muted">گارانتی توان</dt>
              <dd className="num mt-1 text-lg font-extrabold text-heading">۲۵ سال</dd>
            </div>
          </dl>
        }
      />

      <section className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2" aria-label="نکات انتخاب پنل">
        <div className="flex gap-4 border-t border-line pt-4">
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-warm-soft text-warm">
            <Sun className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-heading">چند پنل لازم دارم؟</h2>
            <p className="mt-1.5 text-sm leading-7 text-muted">
              برای یک اینورتر ۵ کیلوواتی، حدود ۶ تا ۷ کیلووات پنل توصیه می‌شود (نسبت DC/AC حدود
              ۱٫۲). با پنل ۵۵۰ وات یعنی ۱۱ تا ۱۳ عدد. در ایران به‌طور میانگین ۴ تا ۵ ساعت آفتاب مؤثر
              در روز داریم.
            </p>
          </div>
        </div>
        <div className="flex gap-4 border-t border-line pt-4">
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
            <Ruler className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-heading">فضای لازم</h2>
            <p className="mt-1.5 text-sm leading-7 text-muted">
              هر پنل ۴۴۰ تا ۵۷۰ وات حدود ۲ تا ۲٫۶ مترمربع فضا می‌گیرد. برای ۵ کیلووات به حدود ۳۰
              مترمربع فضای بدون سایه نیاز داری؛ شیب و فاصله ردیف‌ها را در محاسبه بگنجان.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="list-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
          <h2 id="list-heading" className="text-lg font-extrabold text-heading">
            پنل‌های موجود{" "}
            <span className="num text-sm font-medium text-muted">({formatNumber(products.length)} مدل)</span>
          </h2>
          <p className="text-2xs text-muted">مرتب‌شده از کم‌توان به پرتوان</p>
        </div>
        <ProductGrid products={products} />
      </section>

      <section className="mt-16 grid gap-8 border-t border-line pt-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <p className="eyebrow">راهنمای انتخاب</p>
          <h2 className="mt-3 text-h2 font-extrabold">مونوکریستال، دوطرفه یا PERC؟</h2>
        </div>
        <div className="prose-fa">
          <p>
            همه پنل‌های این صفحه مونوکریستال هستند؛ تفاوت اصلی در فناوری سلول (PERC، TOPCon یا HPBC)
            و ساختار دوطرفه است. پنل دوطرفه در نصب روی سازه بلند یا سقف روشن، از بازتاب نور پشت هم
            برق تولید می‌کند و ۵ تا ۱۵ درصد بازدهی بیشتر دارد. برای بام مسکونی با فضای محدود، پنل با
            راندمان بالاتر بهتر از پنل ارزان‌تر است.
          </p>
          <p>
            برای دیدن اینورترهای سازگار به <Link href="/inverter/on-grid">اینورتر آنگرید</Link> و
            برای مقایسه برندها به <Link href="/brand/longi">لانگی</Link> و{" "}
            <Link href="/brand/ja-solar">جی‌ای سولار</Link> سر بزن.
          </p>
        </div>
      </section>
    </div>
  );
}
