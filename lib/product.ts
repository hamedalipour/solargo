import type { Product } from "@/lib/catalog/schema";
import { formatNumber } from "@/lib/format";
import { inverterTypeShort } from "@/lib/labels";

export function inventoryLabel(product: Product): string {
  return product.inStock ? "موجود در انبار" : "پیش‌فروش";
}

export function primarySpec(product: Product): string {
  if (product.category === "inverter") {
    const power = formatNumber(product.powerKw ?? 0, Number.isInteger(product.powerKw) ? 0 : 1);
    return `${power} کیلووات ${inverterTypeShort[product.type ?? "hybrid"]}`;
  }
  if (product.category === "battery") {
    return `${formatNumber(product.capacityKwh ?? 0, 2)} کیلووات‌ساعت`;
  }
  return `${formatNumber(product.panelPowerW ?? 0)} وات`;
}
