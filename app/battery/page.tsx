import Link from "next/link";
import { BatteryCharging, ShieldCheck, Zap } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductCard";
import { batteryProducts } from "@/lib/catalog";
import { formatNumber, formatToman } from "@/lib/format";
import { breadcrumbJsonLd, itemListJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

const title = "خرید باتری لیتیومی خورشیدی با قیمت روز";
const description =
  "باتری لیتیومی LiFePO4 برای سیستم خورشیدی: ظرفیت ۲٫۵ تا ۱۶ کیلووات‌ساعت، ۴۸ ولت و ولتاژ بالا، با عمر چرخه و گارانتی مشخص و قیمت تومانی.";

export const metadata = pageMetadata({ title, description, path: "/battery" });

export default function BatteryPage() {
  const products = [...batteryProducts].sort((a, b) => Number(b.inStock) - Number(a.inStock) || a.priceToman - b.priceToman);
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "باتری خورشیدی", path: "/battery" },
  ];

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd
        data={[breadcrumbJsonLd(breadcrumbs), itemListJsonLd(products, "باتری‌های خورشیدی موجود")]}
      />
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow={`${formatNumber(products.length)} مدل · ۴۸ ولت و ولتاژ بالا`}
        title={title}
        lede={
          <>
            باتری، قلب سیستم پشتیبان است. در این صفحه باتری‌های LiFePO4 با ظرفیت، ولتاژ، عمق تخلیه و
            گارانتی مشخص کنار قیمت آمده‌اند تا بتوانی هزینه هر کیلووات‌ساعت را مقایسه کنی.
          </>
        }
        aside={
          <dl className="flex gap-8 border-s border-line ps-6">
            <div>
              <dt className="text-2xs text-muted">شروع قیمت</dt>
              <dd className="num mt-1 text-lg font-extrabold text-heading">
                {formatToman(products[0]?.priceToman ?? 0)}
              </dd>
            </div>
            <div>
              <dt className="text-2xs text-muted">عمر چرخه (LiFePO4)</dt>
              <dd className="num mt-1 text-lg font-extrabold text-heading">۶۰۰۰+</dd>
            </div>
          </dl>
        }
      />

      <section className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-3" aria-label="نکات انتخاب باتری">
        {[
          {
            icon: BatteryCharging,
            title: "ظرفیت را درست حساب کن",
            text: "برای هر کیلووات‌ساعت مصرف شبانه، حدود ۱٫۲ کیلووات‌ساعت باتری لازم است (با احتساب عمق تخلیه ۹۰٪).",
          },
          {
            icon: Zap,
            title: "ولتاژ را هماهنگ کن",
            text: "باتری ۴۸ ولت با اینورترهای آفگرید و هیبرید ۴۸ ولت کار می‌کند؛ باتری ولتاژ بالا فقط با همان برند.",
          },
          {
            icon: ShieldCheck,
            title: "عمر چرخه مهم است",
            text: "LiFePO4 با بیش از ۶۰۰۰ چرخه، حدود ۱۵ سال عمر روزانه دارد؛ باتری سرب‌اسیدی یک‌سوم این عمر را می‌دهد.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="border-t border-line pt-4">
              <Icon className="h-4.5 w-4.5 text-accent" aria-hidden="true" />
              <h2 className="mt-2.5 text-sm font-bold text-heading">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-7 text-muted">{item.text}</p>
            </div>
          );
        })}
      </section>

      <section className="mt-12" aria-labelledby="list-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
          <h2 id="list-heading" className="text-lg font-extrabold text-heading">
            باتری‌های موجود{" "}
            <span className="num text-sm font-medium text-muted">({formatNumber(products.length)} مدل)</span>
          </h2>
          <p className="text-2xs text-muted">قیمت‌ها بدون مالیات بر ارزش افزوده</p>
        </div>
        <ProductGrid products={products} />
      </section>

      <section className="mt-16 grid gap-8 border-t border-line pt-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <p className="eyebrow">راهنمای ظرفیت</p>
          <h2 className="mt-3 text-h2 font-extrabold">چند کیلووات‌ساعت باتری لازم دارم؟</h2>
        </div>
        <div className="prose-fa">
          <p>
            اول مصرف شبانه خانه را حساب کن: چند وات، چند ساعت. مثلاً یخچال ۱۵۰ وات برای ۲۴ ساعت
            می‌شود ۳٫۶ کیلووات‌ساعت، به‌علاوه روشنایی و تلویزیون. اگر مجموع شبانه ۵ کیلووات‌ساعت
            باشد، یک باتری ۵٫۱۲ کیلووات‌ساعتی معمولاً کافی است؛ برای دو روز ابری پشت‌سرهم، دو برابر
            ظرفیت لازم داری.
          </p>
          <p>
            برای انتخاب اینورتر سازگار، به صفحه <Link href="/inverter/off-grid">اینورتر آفگرید</Link>{" "}
            یا <Link href="/inverter/hybrid">هیبریدی</Link> برو. باتری‌های پایلون‌تک و فلیسیتی در
            صفحه برندشان <Link href="/brand/pylontech">اینجا</Link> توضیح داده شده‌اند.
          </p>
        </div>
      </section>
    </div>
  );
}
