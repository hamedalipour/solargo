import { ImageResponse } from "next/og";
import { brandName, getProduct, products } from "@/lib/catalog";
import { formatToman } from "@/lib/format";
import { primarySpec } from "@/lib/product";
import { FaChip, FaLine } from "@/lib/og-text";
import { loadVazirmatn } from "@/lib/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

const heading = "#0e1a16";
const muted = "#5c6b65";
const line = "#e6e5dd";
const accent = "#0b6b4f";

export default async function ProductOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  const { regular, bold } = await loadVazirmatn();

  const title = product?.title ?? "محصول خورشیدی";
  const brand = product ? brandName(product.brand) : "ماندگار انرژی تابان";
  const price = product ? formatToman(product.priceToman) : "";
  const spec = product ? primarySpec(product) : "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#ffffff",
          fontFamily: "Vazirmatn",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <FaLine text={brand} fontSize={24} color={accent} width={300} gap={8} />
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                backgroundColor: accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: 14, height: 14, borderRadius: 999, backgroundColor: "#f7f6f2" }} />
            </div>
            <FaLine text="ماندگار انرژی تابان" fontSize={26} color={heading} fontWeight={700} width={150} gap={8} />
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%" }}>
          <FaLine text={title} fontSize={46} color={heading} fontWeight={700} gap={14} lineHeight={1.55} width={1000} />
          <FaLine text={spec} fontSize={26} color={muted} gap={10} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", width: "100%", height: 1, backgroundColor: line }} />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4, width: 460 }}>
              <FaLine text="قیمت روز" fontSize={20} color={muted} gap={7} lineHeight={1.3} />
              <FaLine text={price} fontSize={40} color={heading} fontWeight={700} gap={8} />
            </div>
            <FaChip width={220} tone="light">
              <FaLine text="گارانتی رسمی" fontSize={22} color={accent} fontWeight={700} gap={7} />
            </FaChip>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Vazirmatn", data: regular, weight: 400, style: "normal" },
        { name: "Vazirmatn", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}

export const dynamic = "force-static";
