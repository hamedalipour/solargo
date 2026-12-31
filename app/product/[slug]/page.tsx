import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, MessagesSquare, Phone, ShieldCheck, Truck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductArt } from "@/components/ProductArt";
import { ProductGrid } from "@/components/ProductCard";
import { site } from "@/content/site";
import {
  brandName,
  getBrand,
  getProduct,
  products,
  relatedProducts,
} from "@/lib/catalog";
import type { Product } from "@/lib/catalog/schema";
import { categoryLabels } from "@/lib/catalog/schema";
import { formatDate, formatNumber, formatToman } from "@/lib/format";
import { inventoryLabel, primarySpec } from "@/lib/product";
import { categoryPath, categoryTitle, inverterTypeShort } from "@/lib/labels";
import { breadcrumbJsonLd, JsonLd, productJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { AddToCart } from "@/components/AddToCart";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const price = formatToman(product.priceToman);
  return pageMetadata({
    title: `${product.title} — ${price}`,
    description: `${product.summary} گارانتی ${formatNumber(product.warrantyYears)} ساله، ${inventoryLabel(product)}. قیمت: ${price}.`,
    path: `/product/${product.slug}`,
  });
}

function ProductBreadcrumbs({ product }: { product: Product }) {
  const items = [
    { name: "خانه", path: "/" },
    { name: categoryTitle[product.category], path: categoryPath[product.category] },
    ...(product.category === "inverter" && product.type
      ? [
          {
            name: `اینورتر ${inverterTypeShort[product.type]}`,
            path: `/inverter/${product.type}`,
          },
        ]
      : []),
    { name: product.title, path: `/product/${product.slug}` },
  ];
  return <Breadcrumbs items={items} />;
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const brand = getBrand(product.brand);
  const related = relatedProducts(product, 4);
  const breadcrumbItems = [
    { name: "خانه", path: "/" },
    { name: categoryTitle[product.category], path: categoryPath[product.category] },
    { name: product.title, path: `/product/${product.slug}` },
  ];

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd data={[productJsonLd(product), breadcrumbJsonLd(breadcrumbItems)]} />
      <ProductBreadcrumbs product={product} />

      <div className="grid gap-9 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-14">
        <div className="lg:sticky lg:top-24">
          <figure className="rounded-[var(--radius-card)] bg-paper p-5 sm:p-8">
            <div className="flex items-center justify-between gap-3 text-2xs text-muted">
              <span className="font-semibold text-ink">{product.model}</span>
              <span>عکس واقعی محصول</span>
            </div>
            {product.image ? (
              <Image
                src={product.image.src}
                alt={product.image.alt}
                width={product.image.width}
                height={product.image.height}
                priority
                sizes="(max-width: 1024px) 92vw, 520px"
                className="mx-auto aspect-square h-auto w-full max-w-[30rem] object-contain mix-blend-multiply"
              />
            ) : (
              <ProductArt
                category={product.category}
                accent={brand?.accent ?? "#0b6b4f"}
                className="h-auto w-full rounded-2xl"
                label={`تصویر شماتیک ${product.title}`}
              />
            )}
            <figcaption className="gallery-label mt-2">
              <b>{brand?.name ?? brandName(product.brand)}</b>
              <span className="num">{product.model}</span>
              <span>{categoryLabels[product.category]}</span>
              <span className="num ms-auto font-bold text-heading">
                {product.inStock ? formatToman(product.priceToman) : "ناموجود"}
              </span>
            </figcaption>
          </figure>

          <ul className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-[var(--radius-tile)] bg-line">
            {[
              {
                icon: ShieldCheck,
                text: `گارانتی ${formatNumber(product.warrantyYears)} ساله`,
              },
              { icon: Truck, text: "ارسال کشوری" },
              { icon: Check, text: inventoryLabel(product) },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.text}
                  className="flex items-center justify-center gap-1.5 bg-canvas px-2 py-3 text-center text-2xs font-medium text-muted"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  {item.text}
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            {brand ? (
              <Link
                href={`/brand/${brand.slug}`}
                className="text-2xs font-semibold tracking-[0.08em] text-accent hover:text-accent-dark"
              >
                {brand.name} / {brand.latinName}
              </Link>
            ) : (
              <span className="text-2xs font-semibold tracking-[0.08em] text-accent">
                {brandName(product.brand)}
              </span>
            )}
            <span
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-2xs font-semibold ${
                product.inStock ? "bg-accent-soft text-accent" : "bg-warm-soft text-warm"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${product.inStock ? "bg-accent" : "bg-warm"}`}
                aria-hidden="true"
              />
              {product.inStock ? "موجود در انبار" : "ناموجود"}
            </span>
          </div>

          <h1 className="mt-3 text-[1.55rem] font-extrabold leading-[1.55] text-heading sm:text-[1.9rem]">
            {product.title}
          </h1>
          <p className="mt-2 text-2xs text-muted">
            {categoryLabels[product.category]} · مدل {product.model}
          </p>
          <p className="mt-4 text-sm leading-8 text-muted">{product.summary}</p>

          <div className="mt-6 rounded-[var(--radius-card)] border border-line p-5 sm:p-6">
            <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="text-2xs text-muted">قیمت محصول</p>
                <p className="num mt-1 text-[1.6rem] font-extrabold leading-tight text-heading">
                  {product.inStock ? formatToman(product.priceToman) : "ناموجود"}
                </p>
              </div>
              <p className="pb-1 text-2xs leading-6 text-muted">
                آخرین به‌روزرسانی
                <br />
                <span className="num text-ink">{formatDate(product.updatedAt)}</span>
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-3 py-4 text-sm">
              <div>
                <dt className="text-2xs text-muted">مشخصه اصلی</dt>
                <dd className="mt-1 font-bold text-heading">{primarySpec(product)}</dd>
              </div>
              <div>
                <dt className="text-2xs text-muted">گارانتی</dt>
                <dd className="num mt-1 font-bold text-heading">
                  {formatNumber(product.warrantyYears)} سال
                </dd>
              </div>
            </dl>

            <div className="flex flex-col gap-2 sm:flex-row">
              {product.inStock && (
                <AddToCart slug={product.slug} title={product.title} priceToman={product.priceToman} />
              )}
              <a href={`tel:${site.phone}`} className="btn btn-outline flex-1">
                <Phone className="h-4 w-4" aria-hidden="true" />
                سفارش تلفنی: <span className="phone">{site.phoneDisplay}</span>
              </a>
              <Link href="/contact" className="btn btn-outline flex-1">
                درخواست پیش‌فاکتور
              </Link>
            </div>
            <a
              href={site.bale}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-accent-strong"
            >
              <MessagesSquare className="h-4 w-4" aria-hidden="true" />
              مشاورهٔ رایگان در بله
            </a>
            <p className="mt-3 text-2xs leading-6 text-muted">{site.priceNote}</p>
          </div>

          <ul className="rule-list mt-5 border-t border-line">
            {product.highlights.map((item) => (
              <li key={item} className="flex gap-2.5 py-2.5 text-sm leading-7 text-muted">
                <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="mt-14 grid gap-8 border-t border-line pt-10 lg:grid-cols-[0.55fr_1.45fr] lg:gap-16" aria-labelledby="specs-heading">
        <div>
          <p className="eyebrow">برگه مشخصات</p>
          <h2 id="specs-heading" className="mt-3 text-h3 font-extrabold">
            مشخصات فنی
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-7 text-muted">
            داده‌ها از برگه فنی سازنده گرفته شده‌اند؛ اگر مشخصه‌ای برای نصب نیاز داری، تلفنی چک
            می‌کنیم.
          </p>
        </div>
        <div>
          <table className="w-full border-collapse text-sm">
            <caption className="sr-only">مشخصات فنی {product.title}</caption>
            <tbody>
              {product.specs.map((spec) => (
                <tr key={spec.label} className="border-b border-line">
                  <th scope="row" className="w-1/2 py-3 pe-4 text-start font-medium text-muted">
                    {spec.label}
                  </th>
                  <td className="py-3 font-semibold text-heading">{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {product.useCases.length > 0 && (
            <div className="mt-6">
              <h3 className="text-2xs font-semibold tracking-[0.08em] text-muted">مناسب برای</h3>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {product.useCases.map((useCase) => (
                  <li
                    key={useCase}
                    className="rounded-full border border-line px-3 py-1.5 text-2xs font-medium text-ink"
                  >
                    {useCase}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="mt-12 border-t border-line pt-8" aria-labelledby="support-heading">
        <h2 id="support-heading" className="text-h3 font-extrabold">
          خرید و پشتیبانی
        </h2>
        <div className="mt-4 grid gap-6 text-sm leading-7 text-muted sm:grid-cols-2">
          <p>
            گارانتی {formatNumber(product.warrantyYears)} ساله با مدرک تحویل؛ شرایط دقیق در{" "}
            <Link href="/warranty">صفحه گارانتی</Link>.
          </p>
          <p>
            ارسال به سراسر کشور؛ جزئیات در <Link href="/shipping">صفحه ارسال</Link>.
          </p>
          <p>
            امکان بازگشت تا ۷ روز؛ شرایط در <Link href="/returns">بازگشت کالا</Link>.
          </p>
          <p>
            برای مقایسه با مدل‌های هم‌رده به{" "}
            <Link href={categoryPath[product.category]}>فهرست {categoryTitle[product.category]}</Link>{" "}
            برگرد.
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-14" aria-labelledby="related-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
            <h2 id="related-heading" className="text-lg font-extrabold text-heading">
              محصولات مشابه
            </h2>
            <p className="text-2xs text-muted">
              برند: {brandName(product.brand)}
              {brand ? ` · ${brand.country}` : ""} ·{" "}
              <Link href={`/brand/${product.brand}`} className="font-semibold text-accent">
                همه محصولات {brandName(product.brand)}
              </Link>
            </p>
          </div>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
