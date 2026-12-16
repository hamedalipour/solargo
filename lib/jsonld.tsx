import { site } from "@/content/site";
import { getBlogImage, type BlogImage } from "@/content/blog-images";
import { brandName } from "@/lib/catalog";
import type { Product } from "@/lib/catalog/schema";
import { absoluteUrl } from "@/lib/seo";

type JsonLdNode = Record<string, unknown>;

export type Crumb = { name: string; path: string };

export function organizationJsonLd(): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${absoluteUrl("/")}#organization`,
    name: site.name,
    alternateName: site.latinName,
    url: absoluteUrl("/"),
    description: site.description,
    telephone: site.phone,
    email: site.email,
    sameAs: [site.telegram, site.whatsapp, site.bale],
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phone,
        contactType: "sales",
        areaServed: "IR",
        availableLanguage: ["fa"],
      },
    ],
  };
}

export function websiteJsonLd(): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}#website`,
    name: site.name,
    url: absoluteUrl("/"),
    inLanguage: "fa-IR",
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
  };
}

export function breadcrumbJsonLd(items: Crumb[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productJsonLd(product: Product): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${absoluteUrl(`/product/${product.slug}`)}#product`,
    name: product.title,
    description: product.summary,
    sku: product.slug,
    brand: { "@type": "Brand", name: brandName(product.brand) },
    category:
      product.category === "inverter"
        ? "اینورتر خورشیدی"
        : product.category === "battery"
          ? "باتری خورشیدی"
          : "پنل خورشیدی",
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/product/${product.slug}`),
      priceCurrency: "IRR",
      price: product.priceToman * 10,
      priceValidUntil: "2027-03-20",
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/PreOrder",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${absoluteUrl("/")}#organization` },
    },
    additionalProperty: product.specs.map((spec) => ({
      "@type": "PropertyValue",
      name: spec.label,
      value: spec.value,
    })),
  };
}

export function itemListJsonLd(products: Product[], name: string): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.title,
      url: absoluteUrl(`/product/${product.slug}`),
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export type ArticleMeta = {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  publishedAt: string;
  updatedAt: string;
};

function blogImageObject(image: BlogImage): JsonLdNode {
  return {
    "@type": "ImageObject",
    url: absoluteUrl(image.src),
    contentUrl: absoluteUrl(image.src),
    width: image.width,
    height: image.height,
    caption: image.caption,
    description: image.alt,
    creditText: image.credit,
  };
}

export function blogPostingJsonLd(article: ArticleMeta, image?: BlogImage): JsonLdNode {
  const articleImage = image ?? getBlogImage(article.slug);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(`/blog/${article.slug}`)}#article`,
    mainEntityOfPage: absoluteUrl(`/blog/${article.slug}`),
    headline: article.title,
    description: article.description,
    keywords: article.keywords.join("، "),
    inLanguage: "fa-IR",
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { "@id": `${absoluteUrl("/")}#organization` },
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
    ...(articleImage
      ? {
          image: blogImageObject(articleImage),
          thumbnailUrl: absoluteUrl(articleImage.src),
        }
      : { image: absoluteUrl("/opengraph-image") }),
  };
}

export function blogListJsonLd(articles: ArticleMeta[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${absoluteUrl("/blog")}#blog`,
    name: `وبلاگ ${site.name}`,
    url: absoluteUrl("/blog"),
    inLanguage: "fa-IR",
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
    blogPost: articles.map((article) => {
      const image = getBlogImage(article.slug);
      return {
        "@type": "BlogPosting",
        headline: article.title,
        url: absoluteUrl(`/blog/${article.slug}`),
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        ...(image ? { image: blogImageObject(image) } : {}),
      };
    }),
  };
}

export function JsonLd({ data }: { data: JsonLdNode | JsonLdNode[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
