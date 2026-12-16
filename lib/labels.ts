import type { Category, InverterType } from "@/lib/catalog/schema";

export const inverterTypeShort: Record<InverterType, string> = {
  "on-grid": "آنگرید",
  "off-grid": "آفگرید",
  hybrid: "هیبریدی",
};

export const categoryPath: Record<Category, string> = {
  inverter: "/inverter",
  battery: "/battery",
  panel: "/panel",
};

export const categoryTitle: Record<Category, string> = {
  inverter: "اینورتر خورشیدی",
  battery: "باتری خورشیدی",
  panel: "پنل خورشیدی",
};

export const brandAccent = "#0b6b4f";
