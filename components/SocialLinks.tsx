import { MessageCircle, MessagesSquare, Send } from "lucide-react";
import { site } from "@/content/site";

export const socialLinks = [
  { label: "تلگرام", href: site.telegram, icon: Send },
  { label: "واتساپ", href: site.whatsapp, icon: MessageCircle },
  { label: "بله", href: site.bale, icon: MessagesSquare },
] as const;

export function SocialLinks({
  variant = "pills",
  className = "",
}: {
  variant?: "pills" | "icons";
  className?: string;
}) {
  if (variant === "icons") {
    return (
      <ul className={`flex items-center gap-1.5 ${className}`}>
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} ${site.name}`}
              title={label}
              className="grid h-6 w-6 place-items-center rounded-full text-muted transition-colors hover:bg-accent-soft hover:text-accent"
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} ${site.name}`}
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
