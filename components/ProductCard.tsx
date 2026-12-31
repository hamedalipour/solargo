import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import type { Product } from "@/lib/catalog/schema";
import { getBrand } from "@/lib/catalog";
import { formatNumber, formatToman } from "@/lib/format";
import { inverterTypeShort } from "@/lib/labels";
import { ProductArt } from "@/components/ProductArt";

function metaLine(product: Product): string {
  if (product.category === "inverter") {
    const power = formatNumber(product.powerKw ?? 0, Number.isInteger(product.powerKw) ? 0 : 1);
    const phase = product.phases === 3 ? "سه‌فاز" : "تک‌فاز";
    return `${power} کیلووات · ${phase}`;
  }
  if (product.category === "battery") {
    return `${formatNumber(product.capacityKwh ?? 0, 2)} کیلووات‌ساعت · ${product.batteryVoltage ?? "۴۸ ولت"}`;
  }
  return `${formatNumber(product.panelPowerW ?? 0)} وات · راندمان ${formatNumber(product.moduleEfficiency ?? 0, 1)}٪`;
}

export function ProductCard({ product }: { product: Product }) {
  const brand = getBrand(product.brand);

  return (
    <article className="group relative flex h-full flex-col">
      <Link
        href={`/product/${product.slug}`}
        className="flex h-full flex-col rounded-[var(--radius-card)]"
      >
        <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-paper ring-1 ring-line/80 transition-[box-shadow,ring-color] duration-300 group-hover:shadow-[var(--shadow-lift)] group-hover:ring-line-strong group-focus-visible:ring-2 group-focus-visible:ring-accent">
          {product.image ? (
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width}
              height={product.image.height}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="aspect-square h-auto w-full object-contain p-5 transition-transform duration-[420ms] ease-out group-hover:scale-[1.035] sm:p-6"
            />
          ) : (
            <ProductArt
              category={product.category}
              accent={brand?.accent ?? "#0b6b4f"}
              className="h-auto w-full transition-transform duration-[420ms] ease-out group-hover:scale-[1.035]"
            />
          )}

          <p
            className={`absolute start-3 top-3 flex items-center gap-1.5 rounded-full bg-canvas/85 px-2.5 py-1 text-2xs font-semibold backdrop-blur ${
              product.inStock ? "text-accent" : "text-warm"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${product.inStock ? "bg-accent" : "bg-warm"}`}
              aria-hidden="true"
            />
            {product.inStock ? "موجود" : "ناموجود"}
          </p>
        </div>

        <div className="flex flex-1 flex-col pt-4">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-2xs font-semibold tracking-[0.08em] text-accent">
              {brand?.name ?? product.brand}
            </span>
            <span className="num truncate text-2xs text-muted-soft">{product.model}</span>
          </div>

          <h3 className="mt-1.5 line-clamp-2 text-[0.95rem] font-semibold leading-7 text-heading">
            {product.title}
          </h3>
          <p className="mt-1 text-xs leading-6 text-muted">
            {product.category === "inverter"
              ? `${inverterTypeShort[product.type ?? "hybrid"]} · `
              : ""}
            {metaLine(product)}
          </p>

          <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-3">
            <p className="num text-[1.05rem] font-extrabold text-heading">
              {product.inStock ? formatToman(product.priceToman) : "ناموجود"}
            </p>
            <span className="flex shrink-0 items-center gap-1 text-2xs font-semibold text-accent transition-transform duration-200 group-hover:-translate-x-0.5">
              جزئیات
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export function ProductGrid({
  products,
  columns = 4,
}: {
  products: Product[];
  columns?: 3 | 4;
}) {
  return (
    <div
      className={`grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 ${
        columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
      }`}
    >
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
