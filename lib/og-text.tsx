import type { CSSProperties, ReactNode } from "react";

type FaLineProps = {
  text: string;
  fontSize: number;
  color: string;
  fontWeight?: number;
  gap?: number;
  lineHeight?: number;
  style?: CSSProperties;
  width?: CSSProperties["width"];
};

export function FaLine({
  text,
  fontSize,
  color,
  fontWeight,
  gap,
  lineHeight,
  style,
  width = "100%",
}: FaLineProps) {
  const wordGap = gap ?? Math.round(fontSize * 0.28);

  const baseStyle: CSSProperties = {
    display: "flex",
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    justifyContent: "flex-start",
    gap: wordGap,
    width,
    fontSize,
    color,
    lineHeight: lineHeight ?? 1.6,
  };

  if (fontWeight !== undefined) {
    baseStyle.fontWeight = fontWeight;
  }

  return (
    <div style={{ ...baseStyle, ...style }}>
      {text.split(/\s+/).map((word, index) => (
        <div key={index} style={{ display: "flex" }}>
          {word}
        </div>
      ))}
    </div>
  );
}

export function FaChip({
  children,
  width,
  tone = "dark",
}: {
  children: ReactNode;
  width: number;
  tone?: "dark" | "light";
}) {
  return (
    <div
      style={{
        display: "flex",
        width,
        padding: "12px 24px",
        borderRadius: 999,
        backgroundColor: tone === "dark" ? "rgba(255,255,255,0.12)" : "#e9f3ee",
        justifyContent: "flex-start",
      }}
    >
      {children}
    </div>
  );
}
