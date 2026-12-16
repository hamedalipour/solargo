import { brandList } from "@/content/brands";
import { batteries } from "@/content/products/batteries";
import { inverters } from "@/content/products/inverters";
import { panels } from "@/content/products/panels";
import { brandSchema, productSchema } from "@/lib/catalog/schema";

const inputs = [...inverters, ...batteries, ...panels];
let failed = false;

const slugs = new Set<string>();
for (const [index, input] of inputs.entries()) {
  const result = productSchema.safeParse(input);
  if (!result.success) {
    failed = true;
    for (const issue of result.error.issues) {
      console.error(
        `✗ محصول #${index + 1} (${String(input.slug ?? "بدون‌اسلاگ")}): ${issue.path.join(".")} — ${issue.message}`,
      );
    }
    continue;
  }
  if (slugs.has(result.data.slug)) {
    failed = true;
    console.error(`✗ اسلاگ تکراری: ${result.data.slug}`);
  }
  slugs.add(result.data.slug);
}

const brandSlugs = new Set<string>();
for (const brand of brandList) {
  const result = brandSchema.safeParse(brand);
  if (!result.success) {
    failed = true;
    for (const issue of result.error.issues) {
      console.error(`✗ برند ${brand.slug}: ${issue.path.join(".")} — ${issue.message}`);
    }
    continue;
  }
  brandSlugs.add(result.data.slug);
}

for (const input of inputs) {
  if (input.brand && !brandSlugs.has(input.brand)) {
    failed = true;
    console.error(`✗ محصول ${input.slug} به برند ثبت‌نشده «${input.brand}» اشاره می‌کند`);
  }
}

const counts = {
  inverter: inputs.filter((item) => item.category === "inverter").length,
  battery: inputs.filter((item) => item.category === "battery").length,
  panel: inputs.filter((item) => item.category === "panel").length,
};

console.log(
  `کاتالوگ: ${inputs.length} محصول (${counts.inverter} اینورتر، ${counts.battery} باتری، ${counts.panel} پنل) و ${brandList.length} برند`,
);

if (failed) {
  process.exitCode = 1;
} else {
  console.log("✓ همه رکوردها معتبرند");
}
