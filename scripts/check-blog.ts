import fs from "node:fs";
import path from "node:path";
import { blogArticles } from "@/content/blog";
import { getBlogImage } from "@/content/blog-images";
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

  const image = getBlogImage(article.slug);
  if (!image) {
    failed = true;
    console.error(`✗ ${article.slug}: عکس شاخص ندارد`);
  } else {
    if (image.alt.trim().length < 25) {
      failed = true;
      console.error(`✗ ${article.slug}: متن جایگزین عکس کوتاه است`);
    }
    if (!image.caption.trim() || !image.credit.trim()) {
      failed = true;
      console.error(`✗ ${article.slug}: عنوان یا اعتبار عکس کامل نیست`);
    }
    if (!(image.width > 0 && image.height > 0)) {
      failed = true;
      console.error(`✗ ${article.slug}: ابعاد عکس نامعتبر است`);
    }
    if (!fs.existsSync(path.join(process.cwd(), "public", image.src))) {
      failed = true;
      console.error(`✗ ${article.slug}: فایل عکس «${image.src}» وجود ندارد`);
    }
  }
}

console.log(`وبلاگ: ${blogArticles.length} مقاله با ${seen.size} اسلاگ یکتا و عکس شاخص معتبر`);

if (failed) {
  process.exitCode = 1;
} else {
  console.log("✓ مقاله‌ها و لینک‌های داخلی معتبرند");
}
