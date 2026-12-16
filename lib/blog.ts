import { blogArticles, type BlogArticle } from "@/content/blog";
import { getBlogImage, type BlogImage } from "@/content/blog-images";

export type { BlogArticle, BlogImage };

export function getArticleImage(slug: string): BlogImage | undefined {
  return getBlogImage(slug);
}

export function getArticle(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}

export function latestArticles(count: number): BlogArticle[] {
  return [...blogArticles]
    .sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))
    .slice(0, count);
}

export function relatedArticles(article: BlogArticle, count = 2): BlogArticle[] {
  const sameCategory = blogArticles.filter(
    (item) => item.slug !== article.slug && item.category === article.category,
  );
  const others = latestArticles(blogArticles.length).filter(
    (item) => item.slug !== article.slug && item.category !== article.category,
  );
  return [...sameCategory, ...others].slice(0, count);
}
