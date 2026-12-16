import Link from "next/link";
import { site } from "@/content/site";

export function Logo({ tone = "ink" }: { tone?: "ink" | "light" }) {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2.5 py-1"
      aria-label={`${site.name} — صفحه اصلی`}
    >
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true" focusable="false">
        <rect width="40" height="40" rx="11" fill="#0b6b4f" />
        <circle cx="20" cy="16" r="4.6" fill="#f7f6f2" />
        <path
          d="M20 6.4v2.4M20 23.2v2.4M10.4 16h2.4M27.2 16h2.4M13.2 9.2l1.7 1.7M25.1 21.1l1.7 1.7M26.8 9.2l-1.7 1.7M14 21.1l-1.7 1.7"
          stroke="#f7f6f2"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M9.5 31.5h21"
          stroke="#9dd7c0"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M13 31.5V28h14v3.5"
          stroke="#9dd7c0"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <span className="flex flex-col">
        <span
          className={`whitespace-nowrap text-[16px] font-extrabold leading-[1.4] tracking-[-0.01em] sm:text-[17px] ${
            tone === "light" ? "text-paper" : "text-heading"
          }`}
        >
          {site.name}
        </span>
        <span
          className={`mt-0.5 whitespace-nowrap text-[9px] font-medium uppercase leading-[1.3] tracking-[0.22em] ${
            tone === "light" ? "text-paper/60" : "text-muted-soft"
          }`}
        >
          {site.latinName}
        </span>
      </span>
    </Link>
  );
}
