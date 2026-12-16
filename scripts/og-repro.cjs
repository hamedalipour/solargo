/**
 * Renders the social-card pipeline the OG routes use (Vazirmatn + FaLine +
 * satori) and fails if it does not produce a PNG. Guards the regression where
 * an undefined font weight made satori throw while prerendering.
 */
require("tsx/cjs");

const React = require("react");
const { ImageResponse } = require("next/dist/compiled/@vercel/og/index.node.js");
const { loadVazirmatn } = require("../lib/og.ts");
const { FaLine } = require("../lib/og-text.tsx");

const h = React.createElement;

async function main() {
  const { regular, bold } = await loadVazirmatn();

  const res = new ImageResponse(
    h(
      "div",
      {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 24,
          width: "100%",
          height: "100%",
          padding: 64,
          background: "#ffffff",
        },
      },
      h(FaLine, { text: "اینورتر خورشیدی با قیمت شفاف", fontSize: 56, color: "#0f172a" }),
      h(FaLine, { text: "Solar Go", fontSize: 28, color: "#64748b", fontWeight: 700 }),
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Vazirmatn", data: regular, weight: 400, style: "normal" },
        { name: "Vazirmatn", data: bold, weight: 700, style: "normal" },
      ],
    },
  );

  const buf = Buffer.from(await res.arrayBuffer());
  const isPng = buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));

  console.log(`og render: ${res.status} ${buf.length} bytes png=${isPng}`);
  if (res.status !== 200 || !isPng || buf.length < 5000) {
    console.error("OG render did not produce a usable PNG");
    process.exit(1);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
