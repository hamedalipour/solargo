import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { getArticleImage, latestArticles } from "@/lib/blog";
import { formatDate, formatNumber } from "@/lib/format";
import { breadcrumbJsonLd, JsonLd, blogListJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

const blogCover = getArticleImage("inverter-buying-guide");

export const metadata = pageMetadata({
  title: "وبلاگ ماندگار انرژی تابان | راهنمای خرید اینورتر، باتری و پنل خورشیدی",
  description:
    "مقاله‌های تخصصی ماندگار انرژی تابان: راهنمای خرید اینورتر خورشیدی، تفاوت هیبریدی و آفگرید، انتخاب باتری لیتیوم، محاسبهٔ تعداد پنل و معرفی مدل‌های برندها.",
  path: "/blog",
  ...(blogCover
    ? {
        image: {
          url: blogCover.src,
          alt: blogCover.alt,
          width: blogCover.width,
          height: blogCover.height,
        },
      }
    : {}),
});

export default function BlogIndexPage() {
  const articles = latestArticles(50);
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "وبلاگ", path: "/blog" },
  ];

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd data={[breadcrumbJsonLd(breadcrumbs), blogListJsonLd(articles)]} />
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow="وبلاگ ماندگار انرژی تابان"
        title="پیش از خرید اینورتر، اینجا را بخوان"
        lede="راهنماهای خرید، مقایسهٔ مدل‌ها و محاسبه‌های فنی به زبان ساده؛ هر مقاله با قیمت‌ها و مدل‌های موجود در انبار هم‌تراز نگه داشته می‌شود."
      />

      <div className="mt-10 border-t border-line">
        {articles.map((article, index) => {
          const image = getArticleImage(article.slug);
          return (
            <article key={article.slug} className="border-b border-line py-7">
              <Link href={`/blog/${article.slug}`} className="group block">
                <div className="grid gap-5 sm:grid-cols-[210px_minmax(0,1fr)] sm:items-center">
                  {image ? (
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        loading={index === 0 ? "eager" : "lazy"}
                        fetchPriority={index === 0 ? "high" : "auto"}
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 210px"
                      />
                    </div>
                  ) : null}
                  <div>
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xs text-muted-soft">
                      <span className="font-semibold text-accent">{article.category}</span>
                      <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        <span className="num">{formatNumber(article.readingMinutes)}</span>
                        دقیقه مطالعه
                      </span>
                    </p>
                    <h2 className="mt-2 max-w-3xl text-lg font-bold leading-8 text-heading group-hover:text-accent md:text-xl">
                      {article.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-muted">{article.excerpt}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-accent">
                      خواندن مقاله
                      <ArrowLeft
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
