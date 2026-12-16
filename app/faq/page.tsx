import Link from "next/link";
import { ChevronDown, MessagesSquare } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/content/site";
import { breadcrumbJsonLd, faqJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

const faqs = [
  {
    question: "برای خانه‌ام چند کیلووات اینورتر لازم دارم؟",
    answer:
      "جمع توان لوازمی که هم‌زمان روشن می‌شوند را حساب کنید و ۲۵ تا ۳۰ درصد برای جریان راه‌اندازی کولر و موتور اضافه کنید. خانه یک‌خوابه معمولاً ۳ تا ۵ کیلووات، خانه با دو کولر گازی ۶ تا ۱۰ کیلووات و کارگاه کوچک ۱۰ کیلووات به بالا لازم دارد.",
  },
  {
    question: "تفاوت اینورتر هیبریدی و آفگرید چیست؟",
    answer:
      "هیبریدی هم به پنل، هم باتری و هم شبکه وصل می‌شود؛ در قطعی برق از باتری برق می‌دهد و در حالت عادی مازاد را به شبکه می‌فرستد. آفگرید فقط با باتری و پنل کار می‌کند و به شبکه وصل نمی‌شود؛ مناسب ویلا و نقاط بدون برق.",
  },
  {
    question: "باتری لیتیوم بخرم یا سرب‌اسیدی؟",
    answer:
      "لیتیوم LiFePO4 گران‌تر است اما بیش از ۶۰۰۰ چرخه عمر دارد، سبک‌تر است و عمق تخلیه بیشتری می‌دهد؛ در مجموع هزینه هر چرخه پایین‌تر است. سرب‌اسیدی فقط برای بودجه خیلی محدود و مصرف کم منطقی است.",
  },
  {
    question: "قیمت‌های سایت چقدر به‌روز است؟",
    answer:
      "هر محصول تاریخ آخرین به‌روزرسانی دارد و قیمت‌ها دوره‌ای بازبینی می‌شوند. چون بازار به نرخ ارز وابسته است، برای فاکتور رسمی و موجودی لحظه‌ای استعلام تلفنی بگیرید. " +
      site.priceNote,
  },
  {
    question: "گارانتی چطور پیگیری می‌شود؟",
    answer:
      "برگه گارانتی و شماره سریال همراه کالا ارسال می‌شود. در صورت بروز مشکل، ابتدا تلفنی عیب‌یابی می‌کنیم؛ اگر نیاز به بررسی کارگاهی باشد، کالا با هماهنگی قبلی پذیرش می‌شود. مدت گارانتی هر محصول در صفحه همان محصول نوشته شده است.",
  },
  {
    question: "ارسال به شهرستان چقدر طول می‌کشد؟",
    answer:
      "ارسال در تهران معمولاً ۱ روز کاری و به شهرستان‌ها ۲ تا ۴ روز کاری است. تجهیزات سنگین با باربری و بسته‌بندی چوبی ارسال می‌شوند. جزئیات در صفحه ارسال آمده است.",
  },
  {
    question: "اگر کالا را نپسندیدم می‌توانم برگردانم؟",
    answer:
      "تا ۷ روز پس از تحویل، در صورت سالم بودن بسته‌بندی و استفاده‌نشدن کالا، امکان بازگشت وجود دارد. کالای نصب‌شده یا آسیب‌دیده قابل بازگشت نیست. شرایط کامل در صفحه بازگشت کالا آمده است.",
  },
  {
    question: "نصب هم انجام می‌دهید؟",
    answer:
      "تمرکز ما فروش و مشاوره فنی است؛ نصب جزو خدمات فروشگاه نیست. اما در انتخاب نصاب و بررسی نقشه چیدمان پنل کنار شما هستیم تا سیستم درست اجرا شود.",
  },
];

export const metadata = pageMetadata({
  title: "سوالات متداول خرید اینورتر و باتری خورشیدی",
  description:
    "پاسخ به پرتکرارترین سوال‌های خرید اینورتر خورشیدی: انتخاب توان، تفاوت هیبریدی و آفگرید، انتخاب باتری، گارانتی، ارسال و بازگشت کالا.",
  path: "/faq",
});

export default function FaqPage() {
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "سوالات متداول", path: "/faq" },
  ];

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd data={[breadcrumbJsonLd(breadcrumbs), faqJsonLd(faqs)]} />
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow={`${faqs.length} سوال پرتکرار`}
        title="سوالات متداول"
        lede="پاسخ کوتاه و دقیق به سوال‌هایی که بیشترین تماس را می‌سازند. اگر جواب سوالت نبود، در بله بپرس."
        aside={
          <a href={site.bale} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <MessagesSquare className="h-4 w-4" aria-hidden="true" />
            مشاورهٔ رایگان در بله
          </a>
        }
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.42fr_1.58fr] lg:gap-16">
        <nav aria-label="موضوع‌های مرتبط" className="self-start">
          <p className="text-2xs font-semibold tracking-[0.1em] text-muted-soft">صفحه‌های مرتبط</p>
          <ul className="mt-3 rule-list border-t border-line">
            {[
              { href: "/inverter", label: "فهرست اینورترها" },
              { href: "/battery", label: "باتری‌ها" },
              { href: "/shipping", label: "شرایط ارسال" },
              { href: "/warranty", label: "گارانتی" },
              { href: "/contact", label: "تماس با ما" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-2.5 text-sm font-semibold text-ink hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-line">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-sm font-semibold leading-7 text-heading [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDown
                  className="mt-1 h-4 w-4 shrink-0 text-muted-soft transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-5 pe-6 text-sm leading-8 text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
