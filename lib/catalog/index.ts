import { brandList } from "@/content/brands";
import { batteries } from "@/content/products/batteries";
import { inverters } from "@/content/products/inverters";
import { panels } from "@/content/products/panels";
import {
  brandSchema,
  inverterTypeLabels,
  productSchema,
  type Brand,
  type Category,
  type InverterType,
  type Product,
  type ProductInput,
} from "@/lib/catalog/schema";

function parseCatalog(inputs: ProductInput[]): Product[] {
  const seen = new Set<string>();
  return inputs.map((input, index) => {
    const result = productSchema.safeParse(input);
    if (!result.success) {
      const details = result.error.issues
        .map((issue) => `${input.slug ?? `#${index}`}.${issue.path.join(".")}: ${issue.message}`)
        .join("\n");
      throw new Error(`داده کاتالوگ نامعتبر است:\n${details}`);
    }
    if (seen.has(result.data.slug)) {
      throw new Error(`اسلاگ تکراری در کاتالوگ: ${result.data.slug}`);
    }
    seen.add(result.data.slug);
    return result.data;
  });
}

export const products: Product[] = parseCatalog([...inverters, ...batteries, ...panels]).sort(
  (a, b) => Number(b.inStock) - Number(a.inStock),
);

export const brands: Brand[] = brandList.map((brand) => brandSchema.parse(brand));

export const inverterProducts = products.filter((product) => product.category === "inverter");
export const batteryProducts = products.filter((product) => product.category === "battery");
export const panelProducts = products.filter((product) => product.category === "panel");

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: Category): Product[] {
  return products.filter((product) => product.category === category);
}

export function getProductsByType(type: InverterType): Product[] {
  return inverterProducts.filter((product) => product.type === type);
}

export function getBrand(slug: string): Brand | undefined {
  return brands.find((brand) => brand.slug === slug);
}

export function brandName(slug: string): string {
  return getBrand(slug)?.name ?? slug;
}

export function getProductsByBrand(slug: string): Product[] {
  return products.filter((product) => product.brand === slug);
}

export function productsByBrandCount(slug: string): number {
  return getProductsByBrand(slug).length;
}

export function relatedProducts(product: Product, limit = 4): Product[] {
  const same = products.filter(
    (candidate) =>
      candidate.slug !== product.slug &&
      candidate.category === product.category &&
      (candidate.type === product.type || product.category !== "inverter"),
  );
  const sameBrand = same.filter((candidate) => candidate.brand === product.brand);
  const rest = same.filter((candidate) => candidate.brand !== product.brand);
  return [...sameBrand, ...rest].slice(0, limit);
}

export function priceRange(category: Category): { min: number; max: number } {
  const list = getProductsByCategory(category);
  const prices = list.map((product) => product.priceToman);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function cheapestByType(type: InverterType): Product | undefined {
  return [...getProductsByType(type)].sort((a, b) => a.priceToman - b.priceToman)[0];
}

export { inverterTypeLabels };
