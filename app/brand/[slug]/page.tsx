import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck, Wrench } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ProductGrid } from "@/components/ProductCard";
import { brands, getBrand, getProductsByBrand } from "@/lib/catalog";
import { formatNumber } from "@/lib/format";
import { breadcrumbJsonLd, itemListJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) return {};
  const count = getProductsByBrand(slug).length;
  return pageMetadata({
    title: `محصولات ${brand.name} (${brand.latinName}) با قیمت روز`,
    description: `${formatNumber(count)} محصول از برند ${brand.name}: ${brand.description.slice(0, 120)}`,
    path: `/brand/${brand.slug}`,
  });
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();
  const products = getProductsByBrand(brand.slug);
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "برندها", path: "/inverter" },
    { name: brand.name, path: `/brand/${brand.slug}` },
  ];

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd
        data={[breadcrumbJsonLd(breadcrumbs), itemListJsonLd(products, `محصولات ${brand.name}`)]}
      />
      <Breadcrumbs items={breadcrumbs} />

      <header className="border-b border-line pb-9">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: brand.accent }}
            aria-hidden="true"
          />
          <p className="text-2xs font-semibold tracking-[0.1em] text-muted">
            {brand.latinName} · {brand.country}
            {brand.foundedYear ? ` · تأسیس ${formatNumber(brand.foundedYear)}` : ""}
          </p>
        </div>
        <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h1 className="max-w-2xl text-h2 font-extrabold">خرید محصولات {brand.name}</h1>
          <dl className="flex shrink-0 gap-8 border-s border-line ps-6">
            <div>
              <dt className="text-2xs text-muted">محصول در کاتالوگ</dt>
              <dd className="num mt-1 text-lg font-extrabold text-heading">
                {formatNumber(products.length)}
              </dd>
            </div>
            <div>
              <dt className="text-2xs text-muted">برند</dt>
              <dd className="mt-1 text-lg font-extrabold text-heading">{brand.latinName}</dd>
            </div>
          </dl>
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-8 text-muted">{brand.description}</p>
      </header>

      <section className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">
        <div className="border-t border-line pt-4">
          <ShieldCheck className="h-4.5 w-4.5 text-accent" aria-hidden="true" />
          <h2 className="mt-2.5 text-sm font-bold text-heading">نقاط قوت برند</h2>
          <ul className="mt-2 space-y-1.5 text-sm leading-7 text-muted">
            {brand.strengths.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="text-accent">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-line pt-4">
          <Wrench className="h-4.5 w-4.5 text-accent" aria-hidden="true" />
          <h2 className="mt-2.5 text-sm font-bold text-heading">خدمات پس از فروش</h2>
          <p className="mt-2 text-sm leading-7 text-muted">{brand.serviceNote}</p>
          <Link
            href="/warranty"
            className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-accent hover:text-accent-dark"
          >
            شرایط کامل گارانتی
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="brand-products">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
          <h2 id="brand-products" className="text-lg font-extrabold text-heading">
            محصولات {brand.name} در انبار
          </h2>
          <p className="text-2xs text-muted">عکس و مشخصات هر مدل در صفحهٔ خودش</p>
        </div>
        {products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <p className="rounded-[var(--radius-tile)] bg-paper p-6 text-sm leading-7 text-muted">
            فعلاً محصولی از این برند در کاتالوگ ثبت نشده است. برای استعلام موجودی تماس بگیرید.
          </p>
        )}
      </section>

      <nav aria-label="سایر برندها" className="mt-14 border-t border-line pt-8">
        <h2 className="text-2xs font-semibold tracking-[0.1em] text-muted-soft">برندهای دیگر</h2>
        <ul className="mt-3 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-4">
          {brands
            .filter((item) => item.slug !== brand.slug)
            .map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/brand/${item.slug}`}
                  className="flex items-baseline justify-between gap-2 border-t border-line py-3 text-sm font-semibold text-ink hover:text-accent"
                >
                  {item.name}
                  <span className="text-2xs font-normal text-muted">{item.country}</span>
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </div>
  );
}
