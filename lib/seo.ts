import type { Metadata } from "next";
import { site } from "@/content/site";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? site.url).replace(/\/+$/, "");

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  type?: "website" | "article";
};

export function pageMetadata({
  title,
  description,
  path,
  noindex = false,
  type = "website",
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type,
      title,
      description,
      url,
      siteName: site.name,
      locale: "fa_IR",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
