import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, MessagesSquare, Phone, Send } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/content/site";
import { breadcrumbJsonLd, JsonLd, organizationJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "تماس با ماندگار انرژی تابان؛ مشاوره خرید اینورتر خورشیدی",
  description: `تلفن، واتساپ، تلگرام، بله، ایمیل و آدرس ${site.name}. مشاوره فنی رایگان پیش از خرید اینورتر، باتری و پنل خورشیدی. ${site.hours}.`,
  path: "/contact",
});

const mapQuery = encodeURIComponent(`${site.address.street}, ${site.address.city}, Iran`);
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

export default function ContactPage() {
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "تماس با ما", path: "/contact" },
  ];

  const channels = [
    {
      href: `tel:${site.phone}`,
      icon: Phone,
      label: "تلفن فروش و مشاوره",
      value: site.phoneDisplay,
      note: site.hours,
      external: false,
      numeric: true,
    },
    {
      href: site.whatsapp,
      icon: MessageCircle,
      label: "واتساپ",
      value: "ارسال پیام و عکس تابلو برق",
      note: "پاسخ در ساعات کاری",
      external: true,
      numeric: false,
    },
    {
      href: site.telegram,
      icon: Send,
      label: "تلگرام",
      value: "@solargo",
      note: "ارسال پیام و مشخصات سیستم",
      external: true,
      numeric: false,
    },
    {
      href: site.bale,
      icon: MessagesSquare,
      label: "بله — مشاورهٔ رایگان",
      value: site.phoneDisplay,
      note: "گفتگوی مستقیم با کارشناس در بله",
      external: true,
      numeric: true,
    },
    {
      href: `mailto:${site.email}`,
      icon: Mail,
      label: "ایمیل",
      value: site.email,
      note: "برای پیش‌فاکتور و همکاری",
      external: false,
      numeric: false,
    },
    {
      href: mapUrl,
      icon: MapPin,
      label: "نشانی",
      value: `${site.address.street}، ${site.address.city}`,
      note: `کد پستی ${site.address.postalCode}`,
      external: true,
      numeric: false,
    },
  ];

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd data={[breadcrumbJsonLd(breadcrumbs), organizationJsonLd()]} />
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow="پاسخ در ساعات کاری"
        title={`تماس با ${site.name}`}
        lede="برای مشاورهٔ رایگان در بله، تلگرام یا واتساپ پیام بدهید؛ برای انتخاب توان اینورتر، بررسی سازگاری باتری یا استعلام قیمت روز هم می‌توانید تماس بگیرید. اگر لیست لوازم خانه را آماده داشته باشید، مشاوره سریع‌تر انجام می‌شود."
        aside={
          <a href={site.bale} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <MessagesSquare className="h-4 w-4" aria-hidden="true" />
            مشاورهٔ رایگان در بله
          </a>
        }
      />

      <section className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-tile)] bg-line sm:grid-cols-2">
        {channels.map((channel) => {
          const Icon = channel.icon;
          return (
            <a
              key={channel.label}
              href={channel.href}
              {...(channel.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group flex items-start gap-4 bg-canvas p-5 transition-colors hover:bg-paper sm:p-6"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-2xs text-muted">{channel.label}</span>
                <span
                  className={`mt-1 block text-base font-bold leading-7 text-heading group-hover:text-accent ${
                    channel.numeric ? "num" : ""
                  }`}
                >
                  {channel.value}
                </span>
                <span className="num mt-1 block text-2xs text-muted">{channel.note}</span>
              </span>
            </a>
          );
        })}
      </section>

      <section className="mt-12 grid gap-8 border-t border-line pt-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <p className="eyebrow">قبل از تماس</p>
          <h2 className="mt-3 flex items-center gap-2 text-h2 font-extrabold">
            <Clock className="h-5 w-5 text-accent" aria-hidden="true" />
            این‌ها را آماده کن
          </h2>
          <p className="mt-3 max-w-xs text-sm leading-7 text-muted">
            با این چهار مورد، مشاوره در همان تماس تمام می‌شود و لازم نیست دوباره تماس بگیری.
          </p>
        </div>
        <div>
          <ol className="rule-list border-t border-line">
            {[
              "فهرست لوازم پرمصرف و توان تقریبی هرکدام (کولر، یخچال، لباسشویی، پمپ)",
              "نوع کنتور: تک‌فاز یا سه‌فاز",
              "هدف: پشتیبان قطعی برق، کاهش قبض یا فروش برق به شبکه",
              "فضای نصب در دسترس و فاصله تا تابلو برق",
            ].map((item, index) => (
              <li key={item} className="flex gap-4 py-3.5 text-sm leading-7 text-muted">
                <span className="num w-5 shrink-0 text-2xs font-semibold text-accent">
                  {index + 1}.۰
                </span>
                {item}
              </li>
            ))}
          </ol>
          <p className="mt-5 text-sm leading-7 text-muted">
            برای دیدن مدل‌ها و قیمت‌ها، از <Link href="/inverter" className="link-underline">فهرست اینورترها</Link>{" "}
            شروع کن یا <Link href="/faq" className="link-underline">سوالات متداول</Link> را بخوان.
          </p>
        </div>
      </section>
    </div>
  );
}
