import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { brands, products } from "@/lib/catalog";
import { formatNumber } from "@/lib/format";
import { FaLine } from "@/lib/og-text";
import { loadVazirmatn } from "@/lib/og";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ink = "#12201c";
const heading = "#0e1a16";
const muted = "#5c6b65";
const line = "#e6e5dd";
const accent = "#0b6b4f";
const paper = "#f7f6f2";

export default async function OpengraphImage() {
  const { regular, bold } = await loadVazirmatn();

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
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: 20,
                backgroundColor: accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: 22, height: 22, borderRadius: 999, backgroundColor: paper }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4, width: 300 }}>
              <FaLine text={site.name} fontSize={32} color={heading} fontWeight={700} lineHeight={1.3} />
              <div style={{ display: "flex", color: muted, fontSize: 17, letterSpacing: 6 }}>
                {site.latinName.toUpperCase()}
              </div>
            </div>
          </div>
          <FaLine text="موجود در انبار · ارسال از تهران" fontSize={22} color={muted} width={430} gap={8} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%" }}>
          <FaLine
            text="اینورتر خورشیدی خانگی و صنعتی"
            fontSize={64}
            color={heading}
            fontWeight={700}
            lineHeight={1.4}
            gap={22}
            width={980}
          />
          <FaLine
            text="عکس واقعی محصول، قیمت تومانی و زمان ارسال کنار هم؛ انتخاب مدل مناسب در سه دقیقه."
            fontSize={25}
            color={muted}
            gap={10}
            width={900}
            lineHeight={1.7}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", width: "100%", height: 1, backgroundColor: line }} />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: 30, color: muted, fontSize: 21 }}>
              <span>{formatNumber(products.length)} مدل</span>
              <span>{formatNumber(brands.length)} برند</span>
              <span>گارانتی رسمی</span>
            </div>
            <FaLine text={site.phoneDisplay} fontSize={24} color={accent} fontWeight={700} width={280} gap={8} />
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
