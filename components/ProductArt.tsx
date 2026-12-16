import type { Category } from "@/lib/catalog/schema";

type ProductArtProps = {
  category: Category;
  accent?: string;
  className?: string;
  label?: string;
};

const paper = "#f7f6f2";
const ink = "#12201c";
const accentSoft = "#e9f3ee";

export function ProductArt({ category, accent = "#0b6b4f", className, label }: ProductArtProps) {
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <rect width="400" height="300" rx="24" fill={paper} />
      <circle cx="318" cy="68" r="46" fill={accentSoft} />
      <circle cx="318" cy="68" r="24" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.45" />
      <path
        d="M318 14v9M318 113v9M263 68h9M364 68h9M279 29l6 6M351 101l6 6M357 29l-6 6M285 101l-6 6"
        stroke={accent}
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.35"
      />
      {category === "inverter" && <InverterBody accent={accent} />}
      {category === "battery" && <BatteryBody accent={accent} />}
      {category === "panel" && <PanelBody accent={accent} />}
    </svg>
  );
}

function InverterBody({ accent }: { accent: string }) {
  return (
    <g>
      <rect x="92" y="176" width="190" height="12" rx="6" fill={ink} opacity="0.1" />
      <rect x="104" y="58" width="166" height="122" rx="14" fill={accent} />
      <rect x="112" y="66" width="150" height="106" rx="10" fill="#ffffff" opacity="0.08" />
      <rect x="126" y="84" width="70" height="46" rx="6" fill={paper} />
      <rect x="134" y="92" width="46" height="5" rx="2.5" fill={accent} opacity="0.55" />
      <rect x="134" y="103" width="54" height="5" rx="2.5" fill={accent} opacity="0.35" />
      <rect x="134" y="114" width="32" height="5" rx="2.5" fill={accent} opacity="0.8" />
      <circle cx="228" cy="94" r="6" fill={accentSoft} />
      <circle cx="246" cy="94" r="6" fill={accentSoft} opacity="0.5" />
      <circle cx="228" cy="114" r="6" fill={accentSoft} opacity="0.75" />
      <rect x="204" y="132" width="6" height="34" rx="3" fill={paper} opacity="0.3" />
      <rect x="218" y="132" width="6" height="34" rx="3" fill={paper} opacity="0.3" />
      <rect x="232" y="132" width="6" height="34" rx="3" fill={paper} opacity="0.3" />
      <rect x="126" y="140" width="62" height="8" rx="4" fill={paper} opacity="0.45" />
      <rect x="126" y="154" width="42" height="8" rx="4" fill={paper} opacity="0.25" />
      <rect x="96" y="58" width="8" height="122" rx="4" fill={ink} opacity="0.08" />
      <path
        d="M120 180v14M140 180v14M160 180v14M180 180v14"
        stroke={accent}
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.4"
      />
    </g>
  );
}

function BatteryBody({ accent }: { accent: string }) {
  return (
    <g>
      <rect x="118" y="180" width="160" height="12" rx="6" fill={ink} opacity="0.1" />
      <rect x="130" y="58" width="136" height="124" rx="12" fill="#e6e5dd" />
      <rect x="136" y="64" width="124" height="112" rx="9" fill={accent} />
      <rect x="148" y="48" width="20" height="12" rx="4" fill={ink} opacity="0.45" />
      <rect x="228" y="48" width="20" height="12" rx="4" fill={ink} opacity="0.45" />
      <rect x="150" y="80" width="96" height="10" rx="5" fill={paper} opacity="0.85" />
      <rect x="150" y="98" width="96" height="10" rx="5" fill={paper} opacity="0.6" />
      <rect x="150" y="116" width="96" height="10" rx="5" fill={paper} opacity="0.4" />
      <rect x="150" y="134" width="60" height="10" rx="5" fill={paper} opacity="0.22" />
      <path d="M214 92l-10 16h9l-6 14 18-20h-9l6-10z" fill={paper} opacity="0.9" />
      <rect x="124" y="70" width="6" height="100" rx="3" fill={ink} opacity="0.1" />
    </g>
  );
}

function PanelBody({ accent }: { accent: string }) {
  const cells = [];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      cells.push(
        <rect
          key={`${row}-${col}`}
          x={118 + col * 42}
          y={72 + row * 40}
          width={36}
          height={34}
          rx="3"
          fill={accent}
          opacity={0.14 + ((row + col) % 3) * 0.07}
        />,
      );
    }
  }
  return (
    <g>
      <g transform="skewY(-5)">
        <rect x="108" y="62" width="184" height="132" rx="8" fill={accent} opacity="0.8" />
        <rect x="114" y="68" width="172" height="120" rx="5" fill="#ffffff" />
        {cells}
      </g>
      <rect x="108" y="192" width="184" height="10" rx="5" fill={ink} opacity="0.12" />
      <rect x="192" y="192" width="16" height="14" rx="3" fill={ink} opacity="0.3" />
    </g>
  );
}
