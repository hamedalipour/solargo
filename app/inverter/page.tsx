import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductCard";
import { getProductsByType, inverterProducts } from "@/lib/catalog";
import { formatNumber, formatToman } from "@/lib/format";
import { inverterTypeShort } from "@/lib/labels";
import { breadcrumbJsonLd, itemListJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

const title = "خرید اینورتر خورشیدی با قیمت روز";
const description =
  "لیست کامل اینورترهای خورشیدی موجود با توان، نوع (آنگرید، آفگرید، هیبریدی)، تعداد فاز، گارانتی و قیمت تومانی. مقایسه مدل‌ها و مشاوره انتخاب توان.";

export const metadata = pageMetadata({ title, description, path: "/inverter" });

const typeNotes: Record<"hybrid" | "on-grid" | "off-grid", string> = {
  hybrid: "باتری + اتصال به شبکه؛ انعطاف‌پذیرترین گزینه برای خانه",
  "on-grid": "بدون باتری، فروش مازاد به شبکه؛ ارزان‌ترین شروع",
  "off-grid": "کاملاً مستقل از شبکه؛ ویلا و مناطق بدون برق",
};

export default function InverterIndexPage() {
  const products = [...inverterProducts].sort((a, b) => Number(b.inStock) - Number(a.inStock) || a.priceToman - b.priceToman);
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "اینورتر خورشیدی", path: "/inverter" },
  ];
  const priceFrom = products[0]?.priceToman ?? 0;

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd
        data={[
          breadcrumbJsonLd(breadcrumbs),
          itemListJsonLd(products, "اینورترهای خورشیدی موجود"),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow={`${formatNumber(products.length)} مدل · قیمت به‌روز`}
        title={title}
        lede={
          <>
            {formatNumber(products.length)} مدل اینورتر خورشیدی از{" "}
            {formatNumber(new Set(products.map((product) => product.brand)).size)} برند، با قیمت
            تومانی و مشخصات فنی قابل مقایسه. اگر بین چند مدل گیر کرده‌ای، اول نوع سیستم را انتخاب کن
            و بعد توان را.
          </>
        }
        aside={
          <dl className="flex gap-8 border-s border-line ps-6">
            <div>
              <dt className="text-2xs text-muted">شروع قیمت</dt>
              <dd className="num mt-1 text-lg font-extrabold text-heading">{formatToman(priceFrom)}</dd>
            </div>
            <div>
              <dt className="text-2xs text-muted">گارانتی</dt>
              <dd className="mt-1 text-lg font-extrabold text-heading">تا ۱۰ سال</dd>
            </div>
          </dl>
        }
      />

      <nav aria-label="دسته‌بندی اینورتر" className="mt-8 grid gap-3 md:grid-cols-3">
        {(["hybrid", "on-grid", "off-grid"] as const).map((type, index) => {
          const list = getProductsByType(type);
          const inStockList = list.filter((product) => product.inStock);
          const from = inStockList.length ? Math.min(...inStockList.map((product) => product.priceToman)) : null;
          return (
            <Link
              key={type}
              href={`/inverter/${type}`}
              className="group flex flex-col rounded-[var(--radius-tile)] border border-line p-5 transition-colors hover:border-line-strong hover:bg-paper/50"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-heading">اینورتر {inverterTypeShort[type]}</h2>
                <span className="num text-2xs text-muted-soft">۰{formatNumber(index + 1)}</span>
              </div>
              <p className="mt-2 text-sm leading-7 text-muted">{typeNotes[type]}</p>
              <div className="mt-auto flex items-baseline justify-between gap-2 border-t border-line pt-3.5 text-2xs">
                <span className="num text-muted">{formatNumber(list.length)} مدل</span>
                <span className="flex items-center gap-1 font-bold text-accent">
                  {from ? `از ${formatToman(from)}` : "ناموجود"}
                  <ArrowLeft
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          );
        })}
      </nav>

      <section className="mt-12" aria-labelledby="list-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
          <h2 id="list-heading" className="text-lg font-extrabold text-heading">
            همه اینورترها <span className="text-sm font-medium text-muted">(موجودها اول)</span>
          </h2>
          <p className="text-2xs text-muted">قیمت‌ها بدون احتساب مالیات بر ارزش افزوده است.</p>
        </div>
        <ProductGrid products={products} />
      </section>

      <section className="mt-16 grid gap-8 border-t border-line pt-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16" aria-labelledby="choose-heading">
        <div>
          <p className="eyebrow">راهنمای توان</p>
          <h2 id="choose-heading" className="mt-3 text-h2 font-extrabold">
            توان اینورتر را چطور انتخاب کنیم؟
          </h2>
        </div>
        <div className="prose-fa">
          <p>
            توان اینورتر را بر اساس جمع توان لوازمی که هم‌زمان روشن می‌شوند انتخاب می‌کنیم، نه بر
            اساس کل مصرف روزانه. برای بارهای موتوردار مثل کولر گازی، جریان راه‌اندازی چند برابر جریان
            نامی است؛ بنابراین حداقل ۲۵ تا ۳۰ درصد ظرفیت اضافه در نظر بگیرید.
          </p>
          <ul>
            <li>روشنایی، تلویزیون و اینترنت: ۱ تا ۲ کیلووات</li>
            <li>خانه یک‌خوابه با یخچال و ماشین لباسشویی: ۳ تا ۵ کیلووات</li>
            <li>خانه با دو کولر گازی: ۶ تا ۱۰ کیلووات</li>
            <li>کارگاه یا سوله کوچک: ۱۰ کیلووات به بالا و معمولاً سه‌فاز</li>
          </ul>
          <p>
            برای انتخاب دقیق بر اساس لوازم خانه، می‌توانید مشخصات مصرف را تلفنی با ما چک کنید یا
            صفحه <Link href="/battery">باتری و محاسبه ظرفیت</Link> را ببینید. تفاوت آنگرید و آفگرید
            هم در <Link href="/inverter/off-grid">صفحه آفگرید</Link> توضیح داده شده است.
          </p>
        </div>
      </section>
    </div>
  );
}
