import { blogArticles } from "@/content/blog";
import { products } from "@/lib/catalog";

const productSlugs = new Set(products.map((product) => product.slug));
const seen = new Set<string>();
let failed = false;

for (const article of blogArticles) {
  if (seen.has(article.slug)) {
    failed = true;
    console.error(`✗ اسلاگ تکراری در وبلاگ: ${article.slug}`);
  }
  seen.add(article.slug);

  for (const path of ["publishedAt", "updatedAt"] as const) {
    if (Number.isNaN(Date.parse(article[path]))) {
      failed = true;
      console.error(`✗ ${article.slug}: تاریخ ${path} نامعتبر است (${article[path]})`);
    }
  }

  if (article.sections.length === 0) {
    failed = true;
    console.error(`✗ ${article.slug}: مقاله هیچ بخشی ندارد`);
  }

  if (article.readingMinutes <= 0) {
    failed = true;
    console.error(`✗ ${article.slug}: زمان مطالعه باید بزرگ‌تر از صفر باشد`);
  }

  for (const productSlug of article.relatedProducts) {
    if (!productSlugs.has(productSlug)) {
      failed = true;
      console.error(`✗ ${article.slug}: محصول مرتبط «${productSlug}» در کاتالوگ نیست`);
    }
  }
}

console.log(`وبلاگ: ${blogArticles.length} مقاله با ${seen.size} اسلاگ یکتا`);

if (failed) {
  process.exitCode = 1;
} else {
  console.log("✓ مقاله‌ها و لینک‌های داخلی معتبرند");
}
