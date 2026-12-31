import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/content/site";
import { brands, products } from "@/lib/catalog";
import { formatNumber } from "@/lib/format";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "درباره ماندگار انرژی تابان؛ فروشنده تخصصی تجهیزات خورشیدی",
  description:
    "ماندگار انرژی تابان فروشنده تخصصی اینورتر، باتری و پنل خورشیدی است. نحوه انتخاب محصول، خدمات پس از فروش و رویکرد ما به قیمت شفاف را بخوانید.",
  path: "/about",
});

const links = [
  { href: "/inverter", label: "فهرست اینورترها با قیمت" },
  { href: "/warranty", label: "شرایط گارانتی" },
  { href: "/contact", label: "راه‌های تماس" },
];

export default function AboutPage() {
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "درباره ما", path: "/about" },
  ];

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow="درباره فروشگاه"
        title={`درباره ${site.name}`}
        lede={
          <>
            {site.name} یک فروشگاه تخصصی تجهیزات خورشیدی است که روی سه چیز تمرکز دارد: مشخصات فنی
            درست، قیمت قابل مقایسه و پشتیبانی بعد از فروش. هدف ما این است که خریدار پیش از پرداخت
            بداند دقیقاً چه مدلی با چه گارانتی‌ای می‌خرد.
          </>
        }
      />

      <section className="mt-8" aria-label="آمار فروشگاه">
        <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-[var(--radius-tile)] bg-line">
          {[
            { value: formatNumber(products.length), label: "مدل در کاتالوگ" },
            { value: formatNumber(brands.length), label: "برند فعال" },
            { value: site.hours, label: "ساعت پاسخ‌گویی" },
          ].map((item) => (
            <div key={item.label} className="bg-paper px-4 py-5 sm:px-6">
              <dd className="num text-lg font-extrabold text-heading sm:text-2xl">{item.value}</dd>
              <dt className="mt-1 text-2xs text-muted">{item.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <figure className="self-start">
          <div className="overflow-hidden rounded-[var(--radius-card)] bg-paper">
            <Image
              src="/stock/solar-technician.jpg"
              alt="نصب و چیدمان پنل‌های خورشیدی توسط نصاب"
              width={1280}
              height={960}
              sizes="(max-width: 1024px) 92vw, 420px"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <figcaption className="gallery-label mt-3">
            <span>چیدمان پنل، مهم‌ترین بخش اجرای درست سیستم است</span>
          </figcaption>
        </figure>

        <div className="prose-fa max-w-none">
          <h2>محصولات را چطور انتخاب می‌کنیم؟</h2>
          <p>
            هر محصولی که در کاتالوگ می‌آید، سه شرط دارد: گارانتی قابل پیگیری، قطعات یدکی در دسترس و
            سازگاری با تجهیزات رایج بازار ایران. به همین دلیل بیشتر مدل‌های ما از برندهایی هستند که
            نمایندگی و خدمات پس از فروش در کشور دارند؛ مثل گرووات، دایو، هوآوی و گودوی.
          </p>
          <p>
            برای هر محصول، مشخصات فنی را از دیتاشیت رسمی می‌نویسیم و مواردی مثل تعداد MPPT، ولتاژ
            باتری و راندمان را حذف نمی‌کنیم؛ چون همین جزئیات است که بعداً باعث ناسازگاری می‌شود.
          </p>

          <h2>قیمت‌ها چطور به‌روز می‌شود؟</h2>
          <p>
            قیمت هر محصول تاریخ به‌روزرسانی دارد. بازار تجهیزات خورشیدی به نرخ ارز وابسته است، پس
            عدد صفحه ممکن است با فاکتور روز تفاوت جزئی داشته باشد. برای همین پیش از خرید تلفنی
            موجودی و قیمت نهایی را تأیید می‌کنیم. جزئیات در <Link href="/faq">سوالات متداول</Link>{" "}
            آمده است.
          </p>

          <h2>پشتیبانی بعد از فروش</h2>
          <p>
            مدرک تحویل، شماره سریال و برگه گارانتی همراه کالا ارسال می‌شود. اگر ایراد فنی پیش بیاید،
            اول تلفنی عیب‌یابی می‌کنیم و در صورت نیاز کالا را برای بررسی می‌پذیریم. شرایط دقیق در
            صفحه <Link href="/warranty">گارانتی</Link> است.
          </p>

          <h2>برندهای موجود</h2>
          <ul className="mt-2 grid grid-cols-2 gap-x-6 sm:grid-cols-3">
            {brands.map((brand) => (
              <li key={brand.slug} className="border-t border-line py-2.5">
                <Link
                  href={`/brand/${brand.slug}`}
                  className="flex items-baseline justify-between gap-2 text-sm font-semibold text-heading no-underline hover:text-accent"
                >
                  {brand.name}
                  <span className="text-2xs font-normal text-muted">{brand.country}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <nav aria-label="صفحات مرتبط" className="mt-12 flex flex-wrap gap-3 border-t border-line pt-8">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="btn btn-outline">
            {link.label}
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        ))}
      </nav>
    </div>
  );
}
