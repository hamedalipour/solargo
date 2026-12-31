import { writeFileSync } from "node:fs";
import { products } from "@/lib/catalog";
writeFileSync("server/products.json", JSON.stringify(products.map(p => ({
  slug: p.slug, title: p.title, category: p.category, priceToman: p.priceToman,
  inStock: p.inStock, image: p.image?.src ?? null,
})), null, 2));
console.log(products.length);
