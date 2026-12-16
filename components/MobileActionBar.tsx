import { MessagesSquare, Phone } from "lucide-react";
import { site } from "@/content/site";

export function MobileActionBar() {
  return (
    <nav
      aria-label="تماس و مشاورهٔ سریع"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/95 px-3 pb-[calc(0.6rem+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_24px_-16px_rgba(18,32,28,0.45)] backdrop-blur lg:hidden"
    >
      <div className="mx-auto flex max-w-xl items-center gap-2">
        <a
          href={`tel:${site.phone}`}
          aria-label={`تماس با ${site.name}: ${site.phoneDisplay}`}
          className="btn btn-outline flex-1 bg-canvas px-3"
        >
          <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span className="whitespace-nowrap">تماس</span>
          <span className="phone hidden whitespace-nowrap sm:inline">{site.phoneDisplay}</span>
        </a>
        <a
          href={site.bale}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="مشاورهٔ رایگان در بله"
          className="btn btn-primary flex-1 px-3"
        >
          <MessagesSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap sm:hidden">مشاوره در بله</span>
          <span className="hidden whitespace-nowrap sm:inline">مشاورهٔ رایگان در بله</span>
        </a>
      </div>
    </nav>
  );
}
