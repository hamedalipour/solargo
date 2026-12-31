import Link from "next/link";
import { ArrowLeft, Mail, MapPin, MessagesSquare, Phone } from "lucide-react";
import { site } from "@/content/site";
import { brands } from "@/lib/catalog";
import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";

const productLinks = [
  { href: "/inverter", label: "همه اینورترها" },
  { href: "/inverter/hybrid", label: "اینورتر هیبریدی" },
  { href: "/inverter/on-grid", label: "اینورتر آنگرید" },
  { href: "/inverter/off-grid", label: "اینورتر آفگرید" },
  { href: "/battery", label: "باتری لیتیومی" },
  { href: "/panel", label: "پنل خورشیدی" },
];

const policyLinks = [
  { href: "/blog", label: "وبلاگ و راهنمای خرید" },
  { href: "/warranty", label: "گارانتی و خدمات پس از فروش" },
  { href: "/shipping", label: "ارسال و تحویل" },
  { href: "/returns", label: "شرایط بازگشت کالا" },
  { href: "/faq", label: "سوالات متداول" },
  { href: "/about", label: "درباره ماندگار انرژی تابان" },
];

export function SiteFooter() {
  const year = new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date());

  return (
    <footer className="mt-20 border-t border-line bg-paper">
      <div className="container-page flex flex-col gap-5 py-9 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-bold text-heading">دقیقاً نمی‌دانی کدام مدل مناسب است؟</p>
          <p className="mt-1 text-sm text-muted">
            توان و نوع سیستم را با هم چک می‌کنیم؛ مشاوره پیش از خرید رایگان است.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:items-center">
          <a
            href={site.bale}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary shrink-0"
          >
            <MessagesSquare className="h-4 w-4" aria-hidden="true" />
            مشاورهٔ رایگان در بله
          </a>
          <a href={`tel:${site.phone}`} className="btn btn-outline shrink-0">
            <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
            <span className="phone">{site.phoneDisplay}</span>
          </a>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page grid gap-x-8 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs space-y-4">
            <Logo />
            <p className="text-sm leading-7 text-muted">
              فروش تخصصی اینورتر، باتری و پنل خورشیدی با مشاوره فنی پیش از خرید و گارانتی رسمی.
            </p>
            <div className="space-y-2.5 text-sm leading-6 text-muted">
              <a href={`tel:${site.phone}`} className="flex items-center gap-2 hover:text-accent">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="phone">{site.phoneDisplay}</span>
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-accent">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {site.email}
              </a>
              <p className="flex items-start gap-2 leading-6">
                <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{site.address.street}، {site.address.city}</span>
              </p>
            </div>
            <div>
              <p className="mb-2 text-2xs font-semibold tracking-[0.1em] text-muted-soft">
                مشاورهٔ آنلاین
              </p>
              <SocialLinks />
            </div>
          </div>

          <nav aria-label="دسته‌بندی محصولات" className="space-y-3">
            <p className="text-2xs font-semibold tracking-[0.12em] text-muted-soft">محصولات</p>
            <ul className="space-y-2.5 text-sm leading-6 text-ink">
              {productLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-accent hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="برندها" className="space-y-3">
            <p className="text-2xs font-semibold tracking-[0.12em] text-muted-soft">برندها</p>
            <ul className="space-y-2.5 text-sm leading-6 text-ink">
              {brands.slice(0, 6).map((brand) => (
                <li key={brand.slug}>
                  <Link href={`/brand/${brand.slug}`} className="hover:text-accent hover:underline">
                    {brand.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/about" className="inline-flex items-center gap-1 font-semibold text-accent">
                  همه برندها
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="خدمات و سیاست‌ها" className="space-y-3">
            <p className="text-2xs font-semibold tracking-[0.12em] text-muted-soft">خدمات</p>
            <ul className="space-y-2.5 text-sm leading-6 text-ink">
              {policyLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-accent hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-2 py-5 text-2xs leading-6 text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. تمام حقوق محفوظ است.</p>
          <p className="max-w-xl sm:text-end">{site.priceNote}</p>
        </div>
      </div>
    </footer>
  );
}
