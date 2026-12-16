import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Phone } from "lucide-react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { getArticle, latestArticles, relatedArticles } from "@/lib/blog";
import { getProduct } from "@/lib/catalog";
import { formatDate, formatNumber, formatToman } from "@/lib/format";
import { blogPostingJsonLd, breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return latestArticles(50).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: `${article.title} | ${site.name}`,
    description: article.description,
    path: `/blog/${article.slug}`,
    type: "article",
  });
}

export default async function ArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = relatedArticles(article);
  const relatedProductItems = article.relatedProducts
    .map((productSlug) => getProduct(productSlug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  const breadcrumbs: BreadcrumbItem[] = [
    { name: "خانه", path: "/" },
    { name: "وبلاگ", path: "/blog" },
    { name: article.title, path: `/blog/${article.slug}` },
  ];

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd data={[breadcrumbJsonLd(breadcrumbs), blogPostingJsonLd(article)]} />
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow={article.category}
        title={article.title}
        lede={article.excerpt}
        aside={
          <div className="text-2xs text-muted lg:text-end">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 lg:justify-end">
              <time dateTime={article.publishedAt}>انتشار: {formatDate(article.publishedAt)}</time>
              <time dateTime={article.updatedAt}>به‌روزرسانی: {formatDate(article.updatedAt)}</time>
            </p>
            <p className="mt-1 flex items-center gap-1 lg:justify-end">
              <Clock className="h-3 w-3" aria-hidden="true" />
              <span className="num">{formatNumber(article.readingMinutes)}</span>
              دقیقه مطالعه
            </p>
          </div>
        }
      />

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="max-w-3xl">
          {article.sections.map((section) => (
            <section key={section.heading} className="border-t border-line py-8 first:border-t-0 first:pt-0">
              <h2 className="text-lg font-extrabold leading-8 text-heading md:text-xl">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="mt-4 text-sm leading-8 text-muted">
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-5 space-y-2.5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet.slice(0, 24)}
                      className="flex gap-2.5 text-sm leading-7 text-ink"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </article>

        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          {relatedProductItems.length > 0 ? (
            <div className="rounded-[var(--radius-card)] border border-line bg-paper p-5">
              <h2 className="text-sm font-extrabold text-heading">محصولات مرتبط در انبار</h2>
              <ul className="mt-4 space-y-3.5">
                {relatedProductItems.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/product/${product.slug}`}
                      className="group flex items-baseline justify-between gap-3 text-sm text-heading hover:text-accent"
                    >
                      <span className="font-semibold">{product.title}</span>
                      <span className="num shrink-0 text-2xs text-muted">{formatToman(product.priceToman)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/inverter"
                className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-accent"
              >
                همهٔ محصولات
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          ) : null}

          <div className="rounded-[var(--radius-card)] border border-line p-5">
            <h2 className="text-sm font-extrabold text-heading">مطمئن‌ترین راه: تماس</h2>
            <p className="mt-2 text-xs leading-6 text-muted">
              مدل پیشنهادی و برآورد هزینه را همان تماس اول می‌گیری؛ بدون تعهد.
            </p>
            <a href={`tel:${site.phone}`} className="btn btn-primary mt-4 w-full justify-center">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="num">{site.phoneDisplay}</span>
            </a>
          </div>
        </aside>
      </div>

      <section className="mt-14 border-t border-line pt-8" aria-labelledby="related-heading">
        <h2 id="related-heading" className="text-h3 font-extrabold text-heading">
          مقاله‌های مرتبط
        </h2>
        <div className="mt-6 border-t border-line">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/blog/${item.slug}`}
              className="group block border-b border-line py-5"
            >
              <p className="text-2xs font-semibold text-accent">{item.category}</p>
              <h3 className="mt-1.5 text-sm font-bold leading-7 text-heading group-hover:text-accent md:text-base">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-6 text-muted">{item.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
