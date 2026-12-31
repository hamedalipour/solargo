"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, MessagesSquare, Phone, Truck } from "lucide-react";
import { navigation, site } from "@/content/site";
import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";
import { CartLink } from "@/components/CartLink";

const inverterTypes = [
  { href: "/inverter/hybrid", label: "هیبریدی" },
  { href: "/inverter/on-grid", label: "آنگرید" },
  { href: "/inverter/off-grid", label: "آفگرید" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden border-b border-line bg-paper sm:block">
        <div className="container-page flex h-9 items-center justify-between text-2xs text-muted">
          <p className="flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            موجود در انبار تهران · ارسال به سراسر ایران
          </p>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline">{site.hours}</span>
            <SocialLinks variant="icons" />
            <a href={`tel:${site.phone}`} className="phone font-semibold text-ink hover:text-accent">
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-line bg-canvas/95 backdrop-blur supports-[backdrop-filter]:bg-canvas/80">
        <div className="container-page flex min-h-[3.75rem] items-center justify-between gap-3 py-2 lg:min-h-16">
          <Logo />
          <CartLink />

          <nav aria-label="ناوبری اصلی" className="hidden items-center gap-0.5 lg:flex">
            <div className="group relative">
              <Link
                href="/inverter"
                className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
              >
                اینورتر خورشیدی
                <ChevronDown
                  className="h-3.5 w-3.5 text-muted-soft transition-transform duration-200 group-hover:rotate-180"
                  aria-hidden="true"
                />
              </Link>
              <div className="invisible absolute inset-x-0 top-full z-10 translate-y-1 rounded-xl border border-line bg-canvas p-1.5 opacity-0 shadow-[var(--shadow-lift)] transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {inverterTypes.map((type) => (
                  <Link
                    key={type.href}
                    href={type.href}
                    className="block whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-paper hover:text-accent"
                  >
                    اینورتر {type.label}
                  </Link>
                ))}
              </div>
            </div>
            {navigation.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/blog"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
            >
              وبلاگ
            </Link>
            <Link
              href="/faq"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
            >
              سوالات متداول
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={`tel:${site.phone}`}
              className="btn btn-primary hidden whitespace-nowrap sm:inline-flex"
              aria-label={`تماس تلفنی: ${site.phoneDisplay}`}
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="phone">{site.phoneDisplay}</span>
            </a>
            <a
              href={`tel:${site.phone}`}
              className="grid h-11 w-11 place-items-center rounded-xl border border-line-strong text-ink sm:hidden"
              aria-label={`تماس تلفنی: ${site.phoneDisplay}`}
            >
              <Phone className="h-4.5 w-4.5" aria-hidden="true" />
            </a>

            <div className="group relative lg:hidden">
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                className="flex h-11 cursor-pointer list-none items-center gap-1.5 rounded-xl border border-line-strong px-3 text-sm font-bold text-ink"
              >
                منو
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${menuOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              <div
                className={`absolute end-0 top-[calc(100%+0.6rem)] z-50 w-[min(19rem,calc(100vw-2.5rem))] rounded-2xl border border-line bg-canvas p-2 shadow-[var(--shadow-plinth)] ${menuOpen ? "block" : "hidden"}`}
              >
                <p className="px-3 pb-2 pt-1 text-2xs font-semibold tracking-wide text-muted-soft">
                  دسته‌بندی محصولات
                </p>
                <ul className="flex flex-col">
                  {[...navigation, { href: "/blog", label: "وبلاگ" }, { href: "/faq", label: "سوالات متداول" }].map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-ink hover:bg-paper hover:text-accent"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 border-t border-line pt-3">
                  <p className="px-3 pb-2 text-2xs font-semibold tracking-wide text-muted-soft">
                    مشاورهٔ آنلاین
                  </p>
                  <SocialLinks className="px-3" />
                </div>
                <a
                  href={site.bale}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="btn btn-primary mt-3 w-full"
                >
                  <MessagesSquare className="h-4 w-4" aria-hidden="true" />
                  مشاورهٔ رایگان در بله
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
