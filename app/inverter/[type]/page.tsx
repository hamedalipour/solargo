import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductGrid } from "@/components/ProductCard";
import { getProductsByType } from "@/lib/catalog";
import type { InverterType } from "@/lib/catalog/schema";
import { inverterTypeLabels } from "@/lib/catalog/schema";
import { formatNumber, formatToman } from "@/lib/format";
import { breadcrumbJsonLd, itemListJsonLd, JsonLd } from "@/lib/jsonld";
import { inverterTypeShort } from "@/lib/labels";
import { pageMetadata } from "@/lib/seo";

type TypeContent = {
  title: string;
  h1: string;
  description: string;
  intro: string;
  bestFor: string[];
  tradeoffs: string[];
};

const content: Record<InverterType, TypeContent> = {
  hybrid: {
    title: "خرید اینورتر هیبریدی با قیمت روز",
    h1: "اینورتر هیبریدی: هم شبکه، هم باتری",
    description:
      "اینورتر هیبریدی خورشیدی با خروجی پشتیبان برای قطعی برق. مقایسه مدل‌های گرووات، دایو، هوآوی و گودوی با قیمت تومانی و گارانتی.",
    intro:
      "اینورتر هیبریدی هم‌زمان به پنل، باتری و شبکه وصل می‌شود. روزها باتری را شارژ می‌کند، مازاد تولید را به شبکه می‌فروشد و هنگام قطعی برق، بارهای متصل به خروجی پشتیبان را روشن نگه می‌دارد. مناسب‌ترین گزینه برای خانه و دفتری که قطعی برق دارد اما نمی‌خواهد کاملاً از شبکه جدا شود.",
    bestFor: [
      "خانه‌ای که قطعی برق دارد و باتری هم می‌خواهد",
      "دفتر یا فروشگاهی با بار حساس (اینترنت، یخچال دارو)",
      "پروژه‌ای که می‌خواهد بعداً باتری اضافه کند",
    ],
    tradeoffs: [
      "قیمت بالاتر از آنگرید به دلیل بردهای پشتیبان و شارژر باتری",
      "بازدهی کمی کمتر در حالت باتری نسبت به آنگرید خالص",
      "نیاز به فضای تهویه‌شده برای اینورتر و باتری",
    ],
  },
  "on-grid": {
    title: "خرید اینورتر آنگرید (متصل به شبکه)",
    h1: "اینورتر آنگرید: ساده‌ترین و ارزان‌ترین راه",
    description:
      "اینورتر آنگرید خورشیدی برای فروش برق به شبکه یا کاهش مصرف روزانه. مدل‌های تک‌فاز و سه‌فاز با قیمت و راندمان مقایسه‌شده.",
    intro:
      "اینورتر آنگرید برق پنل را به برق هم‌فرکانس شبکه تبدیل می‌کند و بدون باتری کار می‌کند. کم‌هزینه‌ترین و کم‌دردسرترین نوع سیستم است، اما در قطعی برق خاموش می‌شود (ضدجزیره‌ای). برای خانه‌ای با برق پایدار و هدف کاهش قبض یا فروش برق مناسب است.",
    bestFor: [
      "کاهش قبض برق در ساعات روز",
      "فروش برق به شبکه با کنتور دوطرفه",
      "سقف کارگاه و سوله با مصرف روزانه",
    ],
    tradeoffs: [
      "بدون باتری، در قطعی برق تولیدی ندارد",
      "نیاز به مجوز و کنتور دوطرفه برای فروش برق",
      "بازگشت سرمایه به تعرفه خرید تضمینی بستگی دارد",
    ],
  },
  "off-grid": {
    title: "خرید اینورتر آفگرید (مستقل از شبکه)",
    h1: "اینورتر آفگرید: برق مستقل، بدون شبکه",
    description:
      "اینورتر آفگرید با شارژر MPPT داخلی برای ویلا و خانه روستایی. مدل‌های ۳ تا ۶ کیلووات با قیمت تومانی و مشخصات کامل.",
    intro:
      "اینورتر آفگرید کاملاً مستقل کار می‌کند: پنل باتری را شارژ می‌کند و اینورتر از باتری برق مصرفی را می‌سازد. برای ویلا، خانه روستایی، کنتینر و هر جایی که شبکه برق وجود ندارد یا قابل اتکا نیست انتخاب می‌شود. بیشتر مدل‌ها شارژ کنترلر MPPT داخلی دارند و ورودی ژنراتور را هم پشتیبانی می‌کنند.",
    bestFor: [
      "ویلا و خانه روستایی بدون برق مطمئن",
      "کاروان و کنتینر",
      "سیستم پشتیبان کوچک با باتری",
    ],
    tradeoffs: [
      "ظرفیت باتری باید برای شب و روزهای ابری کافی باشد",
      "بازدهی کمتر از آنگرید و هیبرید",
      "هزینه باتری سهم بزرگی از بودجه است",
    ],
  },
};

const types: InverterType[] = ["hybrid", "on-grid", "off-grid"];

export const dynamicParams = false;

export function generateStaticParams() {
  return types.map((type) => ({ type }));
}

export async function generateMetadata({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  if (!types.includes(type as InverterType)) return {};
  const page = content[type as InverterType];
  return pageMetadata({
    title: page.title,
    description: page.description,
    path: `/inverter/${type}`,
  });
}

export default async function InverterTypePage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  if (!types.includes(type as InverterType)) notFound();
  const inverterType = type as InverterType;
  const page = content[inverterType];
  const products = [...getProductsByType(inverterType)].sort((a, b) => Number(b.inStock) - Number(a.inStock) || a.priceToman - b.priceToman);
  const cheapest = products[0];
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "اینورتر خورشیدی", path: "/inverter" },
    { name: inverterTypeShort[inverterType], path: `/inverter/${inverterType}` },
  ];

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd
        data={[
          breadcrumbJsonLd(breadcrumbs),
          itemListJsonLd(products, `اینورتر ${inverterTypeShort[inverterType]}`),
        ]}
      />
      <Breadcrumbs items={breadcrumbs} />

      <header className="grid gap-8 border-b border-line pb-9 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
        <div>
          <p className="eyebrow">اینورتر {inverterTypeShort[inverterType]}</p>
          <h1 className="mt-3 max-w-2xl text-h2 font-extrabold">{page.h1}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-8 text-muted">{page.intro}</p>
        </div>
        <aside className="self-start lg:border-s lg:border-line lg:ps-8">
          <dl className="space-y-3">
            <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
              <dt className="text-xs text-muted">تعداد مدل</dt>
              <dd className="num text-base font-bold text-heading">{formatNumber(products.length)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
              <dt className="text-xs text-muted">شروع قیمت</dt>
              <dd className="num text-base font-bold text-heading">
                {cheapest ? formatToman(cheapest.priceToman) : "—"}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
              <dt className="text-xs text-muted">نوع اتصال</dt>
              <dd className="text-base font-bold text-heading">{inverterTypeLabels[inverterType]}</dd>
            </div>
          </dl>
          <nav aria-label="دسته‌های مرتبط" className="mt-4 flex flex-col gap-1">
            {types
              .filter((item) => item !== inverterType)
              .map((item) => (
                <Link
                  key={item}
                  href={`/inverter/${item}`}
                  className="flex items-center justify-between rounded-lg py-2 text-sm font-semibold text-accent hover:text-accent-dark"
                >
                  اینورتر {inverterTypeShort[item]}
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ))}
            <Link
              href="/battery"
              className="flex items-center justify-between rounded-lg py-2 text-sm font-semibold text-accent hover:text-accent-dark"
            >
              باتری لیتیومی
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </nav>
        </aside>
      </header>

      <section className="mt-10" aria-labelledby="products-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
          <h2 id="products-heading" className="text-lg font-extrabold text-heading">
            مدل‌های موجود {inverterTypeShort[inverterType]}
          </h2>
          <p className="text-2xs text-muted">قیمت‌ها بدون مالیات بر ارزش افزوده</p>
        </div>
        <ProductGrid products={products} />
      </section>

      <section className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="text-base font-bold text-heading">مناسب چه کسی است؟</h2>
          <ul className="rule-list mt-3 border-t border-line">
            {page.bestFor.map((item) => (
              <li key={item} className="flex gap-3 py-3 text-sm leading-7 text-muted">
                <span aria-hidden="true" className="text-accent">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-base font-bold text-heading">نکته‌هایی که باید بدانی</h2>
          <ul className="rule-list mt-3 border-t border-line">
            {page.tradeoffs.map((item) => (
              <li key={item} className="flex gap-3 py-3 text-sm leading-7 text-muted">
                <span aria-hidden="true" className="text-warm">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="prose-fa mt-12">
        <h2>قبل از سفارش چه چیزی را چک کنیم؟</h2>
        <p>
          ولتاژ باتری را با مدل باتری موجودت هماهنگ کن (۴۸ ولت رایج‌ترین است). توان پشتیبان را با
          جمع بار لوازم مهم بسنج، نه با کل بار ساختمان. و مطمئن شو فضای نصب تهویه دارد؛ دمای بالا
          عمر اینورتر را کم می‌کند.
        </p>
        <p>
          راهنمای مقایسه برندها در صفحه <Link href="/brand/growatt">گرووات</Link> و{" "}
          <Link href="/brand/deye">دایو</Link> آمده و فهرست کامل در{" "}
          <Link href="/inverter">صفحه اینورترها</Link> است.
        </p>
      </section>
    </div>
  );
}
