import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Check, MessagesSquare, ShieldCheck, Sun, Truck } from "lucide-react";
import { ProductGrid } from "@/components/ProductCard";
import { site } from "@/content/site";
import {
  brands,
  cheapestByType,
  getProduct,
  inverterProducts,
  priceRange,
  products,
} from "@/lib/catalog";
import { latestArticles } from "@/lib/blog";
import { formatNumber, formatToman, formatDate } from "@/lib/format";
import { faqJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  path: "/",
});

const faqs = [
  {
    question: "برای خانه‌ام چند کیلووات اینورتر لازم دارم؟",
    answer:
      "به جمع توان هم‌زمان لوازم پرمصرف (کولر، یخچال، ماشین لباسشویی) و مقدار مصرف روزانه بستگی دارد. برای یک خانه معمولی ۳ تا ۵ کیلووات نقطه شروع رایج است و برای خانه با دو کولر گازی ۶ تا ۱۰ کیلووات.",
  },
  {
    question: "تفاوت اینورتر هیبریدی و آفگرید چیست؟",
    answer:
      "هر دو با باتری کار می‌کنند؛ اما هیبریدی به شبکه هم وصل می‌شود و می‌تواند مازاد تولید را صادر یا کمبود را از شبکه بگیرد. آفگرید کاملاً مستقل است و فقط از باتری و پنل تغذیه می‌شود.",
  },
  {
    question: "قیمت‌ها چقدر به‌روز است؟",
    answer:
      "قیمت هر محصول تاریخ به‌روزرسانی دارد و به‌صورت دوره‌ای بازبینی می‌شود. چون بازار ارز نوسان دارد، برای فاکتور رسمی و موجودی لحظه‌ای با ما تماس بگیرید.",
  },
];

const shelves = [
  {
    href: "/inverter",
    index: "۰۱",
    title: "اینورتر خورشیدی",
    note: "هیبریدی، آنگرید و آفگرید از ۳ تا ۳۵۰ کیلووات",
    image: {
      src: "/products/growatt-wit-15k-hu.webp",
      alt: "اینورتر هیبریدی گرووات WIT 15K-HU",
    },
    category: "inverter" as const,
  },
  {
    href: "/battery",
    index: "۰۲",
    title: "باتری لیتیومی",
    note: "ذخیرهٔ برق برای شب و قطعی‌های شبکه",
    image: {
      src: "/products/growatt-hope-16-0lm-a1.webp",
      alt: "باتری لیتیومی گرووات HOPE 16.0LM-A1",
    },
    category: "battery" as const,
  },
  {
    href: "/panel",
    index: "۰۳",
    title: "پنل خورشیدی",
    note: "سلول‌های N-type و TOPCon تا ۷۲۵ وات",
    image: {
      src: "/products/ja-solar-725w.webp",
      alt: "پنل خورشیدی ۷۲۵ واتی JA Solar",
    },
    category: "panel" as const,
  },
];

export default function HomePage() {
  const hero = getProduct("growatt-wit-15k-hu") ?? inverterProducts[0];
  const featured = [
    "growatt-wit-15k-hu",
    "growatt-spf-6000-es-plus",
    "growatt-mod-10ktl3-x",
    "growatt-hope-16-0lm-a1",
  ]
    .map((slug) => getProduct(slug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const priceFrom = Math.min(
    ...(["hybrid", "on-grid", "off-grid"] as const).map(
      (type) => cheapestByType(type)?.priceToman ?? Infinity,
    ),
  );
  const heroBrand = brands.find((brand) => brand.slug === hero.brand);

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />

      <section className="container-page pt-10 md:pt-14" aria-labelledby="hero-heading">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.94fr)] lg:gap-14">
          <div className="rise">
            <p className="eyebrow">موجود در انبار · ارسال از تهران</p>
            <h1
              id="hero-heading"
              className="mt-4 max-w-[13ch] text-display font-extrabold text-heading"
            >
              اینورتر خورشیدی خانگی و صنعتی
            </h1>
            <p className="mt-5 max-w-lg text-[0.95rem] leading-8 text-muted sm:text-base">
              عکس واقعی محصول، قیمت تومانی و زمان ارسال کنار هم؛ انتخاب مدل مناسب در سه دقیقه،
              بدون رفت‌وبرگشت بین سایت‌ها.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/inverter" className="btn btn-primary">
                خرید و استعلام قیمت
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={site.bale}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <MessagesSquare className="h-4 w-4 text-accent" aria-hidden="true" />
                مشاورهٔ رایگان در بله
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
              {[`${formatNumber(products.length)} مدل`, `${formatNumber(brands.length)} برند`, "گارانتی رسمی"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ),
              )}
            </ul>
          </div>

          <figure className="rise rise-1">
            <div className="rounded-[var(--radius-card)] bg-paper p-5 ring-1 ring-line/70 sm:p-8">
              <div className="flex items-center justify-between gap-3 text-2xs text-muted">
                <span className="font-semibold text-ink">ویترین امروز</span>
                <span>عکس واقعی محصول</span>
              </div>
              <Link href={`/product/${hero.slug}`} className="block">
                <Image
                  src="/products/growatt-wit-15k-hu.webp"
                  alt={hero.image?.alt ?? hero.title}
                  width={768}
                  height={768}
                  priority
                  sizes="(max-width: 1024px) 90vw, 440px"
                  className="mx-auto aspect-square w-full max-w-[26rem] object-contain mix-blend-multiply transition-transform duration-300 hover:scale-[1.02]"
                />
              </Link>
              <figcaption className="gallery-label mt-2">
                <b>{heroBrand?.name ?? "گرووات"}</b>
                <span className="num">{hero.model}</span>
                <span>هیبریدی سه‌فاز · {formatNumber(hero.powerKw ?? 0)} کیلووات</span>
                <span className="num ms-auto font-bold text-heading">
                  {formatToman(hero.priceToman)}
                </span>
              </figcaption>
            </div>
            <div className="mt-3 flex items-center justify-between gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                موجود · ارسال از تهران
              </span>
              <Link
                href={`/product/${hero.slug}`}
                className="inline-flex items-center gap-1 font-semibold text-ink hover:text-accent"
              >
                مشاهدهٔ محصول
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </figure>
        </div>
      </section>

      <section className="mt-12 border-y border-line md:mt-16" aria-label="وضعیت فروشگاه">
        <dl className="container-page grid grid-cols-2 gap-px bg-line/70 md:grid-cols-4">
          {[
            { label: "مدل موجود در انبار", value: formatNumber(products.length) },
            { label: "برند با گارانتی رسمی", value: formatNumber(brands.length) },
            { label: "شروع قیمت اینورتر", value: formatToman(priceFrom) },
            { label: "ارسال", value: "سراسر ایران" },
          ].map((stat) => (
            <div key={stat.label} className="bg-canvas px-4 py-5 sm:px-6">
              <dt className="text-2xs text-muted">{stat.label}</dt>
              <dd className="num mt-1.5 text-base font-bold text-heading sm:text-lg">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-page pt-14 md:pt-20" aria-labelledby="shelves-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">دسته‌بندی</p>
            <h2 id="shelves-heading" className="mt-3 text-h2 font-extrabold">
              از کدام قفسه شروع می‌کنی؟
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-muted">
            هر دسته قیمت شروع و تعداد مدل را نشان می‌دهد تا بدون باز کردن صفحه‌ها مقایسه کنی.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {shelves.map((shelf) => {
            const range = priceRange(shelf.category);
            const count = products.filter((product) => product.category === shelf.category).length;
            return (
              <Link
                key={shelf.href}
                href={shelf.href}
                className="group flex flex-col rounded-[var(--radius-card)] border border-line transition-colors hover:border-line-strong hover:bg-paper/40"
              >
                <div className="relative overflow-hidden rounded-t-[var(--radius-card)] bg-paper p-5">
                  <span className="num absolute start-5 top-5 text-2xs font-semibold text-muted-soft">
                    {shelf.index}
                  </span>
                  <Image
                    src={shelf.image.src}
                    alt={shelf.image.alt}
                    width={768}
                    height={768}
                    sizes="(max-width: 768px) 90vw, 30vw"
                    className="mx-auto aspect-[4/3] w-full max-w-[16rem] object-contain mix-blend-multiply transition-transform duration-[420ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-h3 font-bold">{shelf.title}</h3>
                    <ArrowLeft
                      className="h-4 w-4 text-muted-soft transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-sm leading-7 text-muted">{shelf.note}</p>
                  <p className="mt-auto flex items-baseline justify-between gap-2 border-t border-line pt-3.5 text-2xs">
                    <span className="text-muted">{formatNumber(count)} مدل</span>
                    <span className="num font-bold text-ink">از {formatToman(range.min)}</span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container-page pt-16 md:pt-20" aria-labelledby="featured-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="eyebrow">پرفروش‌های ویترین</p>
            <h2 id="featured-heading" className="mt-3 text-h2 font-extrabold">
              چهار مدلی که بیشتر انتخاب می‌شوند
            </h2>
          </div>
          <Link href="/inverter" className="group inline-flex items-center gap-1.5 text-sm font-bold text-accent">
            همهٔ اینورترها
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-8">
          <ProductGrid products={featured} />
        </div>
      </section>

      <section className="mt-16 bg-paper py-14 md:mt-20 md:py-20" aria-labelledby="steps-heading">
        <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">راهنمای انتخاب</p>
            <h2 id="steps-heading" className="mt-3 text-h2 font-extrabold">
              سه دقیقه تا انتخاب درست
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-8 text-muted">
              بیشتر خریدارها اول مدل را انتخاب می‌کنند و بعد توان را؛ ترتیب برعکس، هم ارزان‌تر است هم
              قابل اعتمادتر.
            </p>
            <Link href="/inverter" className="btn btn-outline mt-6">
              دیدن مدل‌ها بر اساس نوع
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ol className="rule-list border-t border-line">
            {[
              {
                title: "توان هم‌زمان را جمع کن",
                text: "کولر، یخچال، لباسشویی و روشنایی را با هم جمع کن؛ عدد حاصل، نقطهٔ شروع انتخاب اینورتر است.",
              },
              {
                title: "نوع سیستم را مشخص کن",
                text: "باتری می‌خواهی؟ هیبریدی. فروش برق به شبکه؟ آنگرید. مستقل از شبکه؟ آفگرید.",
              },
              {
                title: "باتری و پنل را مچ کن",
                text: "ولتاژ باتری و توان پنل باید با اینورتر هم‌خوان باشد؛ در صفحهٔ هر محصول این‌ها آمده است.",
              },
            ].map((step, index) => (
              <li key={step.title} className="flex gap-5 py-5">
                <span className="num w-8 shrink-0 pt-0.5 text-2xs font-semibold text-accent">
                  ۰{formatNumber(index + 1)}
                </span>
                <div>
                  <h3 className="text-base font-bold">{step.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page pt-16 md:pt-20" aria-labelledby="trust-heading">
        <div className="grid items-center gap-9 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div className="overflow-hidden rounded-[var(--radius-card)] bg-paper">
            <Image
              src="/stock/rooftop-solar.jpg"
              alt="نصب پنل‌های خورشیدی روی پشت‌بام یک ساختمان"
              width={1280}
              height={853}
              sizes="(max-width: 1024px) 92vw, 560px"
              className="aspect-[4/3] w-full object-cover"
            />
            <p className="gallery-label m-0 border-t-0 px-5 py-3">
              <span>نمونهٔ نصب پشت‌بام · Solar Go</span>
            </p>
          </div>
          <div>
            <p className="eyebrow">چرا Solar Go</p>
            <h2 id="trust-heading" className="mt-3 text-h2 font-extrabold">
              حتی یک مدل بدون عکس واقعی نمی‌فروشیم
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-8 text-muted">
              در بازار تجهیزات خورشیدی، عکس‌های تکراری و مشخصات نادرست زیاد است. هر کالای ویترین با
              عکس خودش، مشخصات فنی سازنده و گارانتی مشخص ثبت شده است.
            </p>
            <ul className="rule-list mt-6 border-t border-line">
              {[
                {
                  icon: ShieldCheck,
                  title: "گارانتی رسمی و بازگشت کالا",
                  text: "گارانتی شرکتی، فاکتور رسمی و ۷ روز مهلت بازگشت اعلام‌شده در شرایط فروش.",
                  href: "/warranty",
                },
                {
                  icon: Truck,
                  title: "ارسال از تهران، بسته‌بندی ایمن",
                  text: "موجودی انبار تهران و ارسال به سراسر کشور با بیمهٔ حمل.",
                  href: "/shipping",
                },
                {
                  icon: MessagesSquare,
                  title: "مشاورهٔ فنی پیش از خرید",
                  text: "مدل را بر اساس بار واقعی خانه پیشنهاد می‌دهیم؛ مشاوره در بله رایگان است.",
                  href: site.bale,
                  external: true,
                },
              ].map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="flex items-center gap-1.5 text-sm font-bold text-heading group-hover:text-accent">
                        {item.title}
                        <ArrowLeft className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                      </span>
                      <span className="mt-1 block text-sm leading-7 text-muted">{item.text}</span>
                    </span>
                  </>
                );
                return (
                  <li key={item.title}>
                    {"external" in item && item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex gap-4 py-4"
                      >
                        {content}
                      </a>
                    ) : (
                      <Link href={item.href} className="group flex gap-4 py-4">
                        {content}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section className="container-page pt-16 md:pt-20" aria-labelledby="brands-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">برندها</p>
            <h2 id="brands-heading" className="mt-3 text-h2 font-extrabold">
              {formatNumber(brands.length)} برند موجود در انبار
            </h2>
          </div>
          <Link href="/about" className="group inline-flex items-center gap-1.5 text-sm font-bold text-accent">
            درباره برندها
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-7 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-4">
          {brands.map((brand) => (
            <li key={brand.slug}>
              <Link
                href={`/brand/${brand.slug}`}
                className="flex items-baseline justify-between gap-2 border-t border-line py-3.5 text-sm text-heading hover:text-accent"
              >
                <span className="font-semibold">{brand.name}</span>
                <span className="text-2xs text-muted">{brand.country}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page pt-16 md:pt-20" aria-labelledby="blog-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">وبلاگ</p>
            <h2 id="blog-heading" className="mt-3 text-h2 font-extrabold">
              پیش از خرید، راهنما را بخوان
            </h2>
          </div>
          <Link href="/blog" className="group inline-flex items-center gap-1.5 text-sm font-bold text-accent">
            همهٔ مقاله‌ها
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-7 border-t border-line">
          {latestArticles(3).map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="group grid gap-1 border-b border-line py-4 sm:grid-cols-[auto_1fr_auto] sm:items-baseline sm:gap-6"
            >
              <span className="text-2xs font-semibold text-accent">{article.category}</span>
              <span className="text-sm font-bold text-heading group-hover:text-accent">
                {article.title}
              </span>
              <time dateTime={article.updatedAt} className="text-2xs text-muted sm:text-end">
                {formatDate(article.updatedAt)}
              </time>
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page pt-16 md:pt-20" aria-labelledby="faq-heading">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">سوالات متداول</p>
            <h2 id="faq-heading" className="mt-3 text-h2 font-extrabold">
              پیش از خرید بدان
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-7 text-muted">
              پاسخ کامل‌تر و سوال‌های بیشتر در صفحهٔ سوالات متداول آمده است.
            </p>
            <Link href="/faq" className="btn btn-quiet mt-4 px-0">
              همهٔ سوالات
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="border-t border-line">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold text-heading [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-200 group-open:rotate-45">
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </summary>
                <p className="pb-5 pe-8 text-sm leading-8 text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pt-16 md:pt-20">
        <div className="grid gap-8 rounded-[var(--radius-card)] border border-line bg-paper px-6 py-9 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-2xs font-semibold tracking-[0.1em] text-accent">رایگان و بدون تعهد</p>
            <h2 className="mt-2 text-h2 font-extrabold">نمی‌دانی کدام مدل مناسب است؟</h2>
            <p className="mt-3 max-w-md text-sm leading-8 text-muted">
              مقدار مصرف و لوازم خانه را بگو؛ مدل پیشنهادی، تعداد پنل و برآورد هزینه را همان تماس
              می‌گیری.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <a
              href={site.bale}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessagesSquare className="h-4 w-4" aria-hidden="true" />
              مشاورهٔ رایگان در بله
            </a>
            <Link href="/contact" className="btn btn-outline">
              سایر راه‌های تماس
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
