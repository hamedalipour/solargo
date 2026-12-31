import type { MetadataRoute } from "next";
import { blogArticles } from "@/content/blog";
import { blogImages, getBlogImage } from "@/content/blog-images";
import { brands, products } from "@/lib/catalog";
import { absoluteUrl } from "@/lib/seo";

const staticPages: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "daily" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/inverter", priority: 0.9, changeFrequency: "daily" },
  { path: "/inverter/hybrid", priority: 0.9, changeFrequency: "daily" },
  { path: "/inverter/on-grid", priority: 0.8, changeFrequency: "daily" },
  { path: "/inverter/off-grid", priority: 0.8, changeFrequency: "daily" },
  { path: "/battery", priority: 0.8, changeFrequency: "daily" },
  { path: "/panel", priority: 0.8, changeFrequency: "daily" },
  { path: "/about", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
  { path: "/warranty", priority: 0.4, changeFrequency: "monthly" },
  { path: "/shipping", priority: 0.4, changeFrequency: "monthly" },
  { path: "/returns", priority: 0.4, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    ...staticPages.map((page) => ({
      url: absoluteUrl(page.path),
      lastModified: now,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      ...(page.path === "/blog"
        ? { images: Object.values(blogImages).map((image) => absoluteUrl(image.src)) }
        : {}),
    })),
    ...products.map((product) => ({
      url: absoluteUrl(`/product/${product.slug}`),
      lastModified: new Date(`${product.updatedAt}T00:00:00Z`),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...blogArticles.map((article) => {
      const image = getBlogImage(article.slug);
      return {
        url: absoluteUrl(`/blog/${article.slug}`),
        lastModified: new Date(`${article.updatedAt}T00:00:00Z`),
        changeFrequency: "monthly" as const,
        priority: 0.6,
        ...(image ? { images: [absoluteUrl(image.src)] } : {}),
      };
    }),
    ...brands.map((brand) => ({
      url: absoluteUrl(`/brand/${brand.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}

export const dynamic = "force-static";
