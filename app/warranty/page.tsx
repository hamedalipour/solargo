import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/content/site";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "شرایط گارانتی و خدمات پس از فروش",
  description:
    "مدت گارانتی اینورتر، باتری و پنل در ماندگار انرژی تابان، مراحل پیگیری خرابی و موارد خارج از گارانتی. قبل از خرید بخوانید.",
  path: "/warranty",
});

const rows = [
  { item: "اینورتر آنگرید / هیبریدی", period: "۲ تا ۱۰ سال بر اساس برند و مدل", note: "مدت دقیق در صفحه محصول" },
  { item: "اینورتر آفگرید اقتصادی", period: "۱ تا ۲ سال", note: "برندهای ماست و فلیسیتی" },
  { item: "باتری لیتیومی", period: "۵ تا ۱۰ سال", note: "مشروط به استفاده با BMS سازگار" },
  { item: "پنل خورشیدی", period: "۲۵ سال گارانتی توان", note: "طبق شرایط کارخانه" },
];

const steps = [
  "تماس با پشتیبانی و شرح مشکل همراه با عکس یا فیلم از نصب و نمایشگر دستگاه.",
  "عیب‌یابی تلفنی برای رد کردن مشکلات سیم‌کشی، پیکربندی و باتری.",
  "در صورت نیاز، پذیرش کالا با هماهنگی قبلی و ارائه برگه گارانتی و شماره سریال.",
  "بررسی در نمایندگی یا کارگاه مجاز و اعلام نتیجه؛ تعمیر یا تعویض طبق شرایط برند.",
];

export default function WarrantyPage() {
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "گارانتی", path: "/warranty" },
  ];

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow="فاکتور رسمی و برگه گارانتی"
        title="گارانتی و خدمات پس از فروش"
        lede={site.warrantyNote}
      />

      <section className="mt-9 overflow-x-auto" aria-labelledby="warranty-table">
        <h2 id="warranty-table" className="mb-3 text-2xs font-semibold tracking-[0.1em] text-muted-soft">
          مدت گارانتی بر اساس دسته محصول
        </h2>
        <table className="w-full min-w-[34rem] border-collapse text-sm">
          <caption className="sr-only">مدت گارانتی بر اساس دسته محصول</caption>
          <thead>
            <tr className="border-b border-line-strong text-2xs text-muted">
              <th scope="col" className="py-2.5 pe-4 text-start font-semibold">دسته محصول</th>
              <th scope="col" className="py-2.5 pe-4 text-start font-semibold">مدت گارانتی</th>
              <th scope="col" className="py-2.5 text-start font-semibold">توضیح</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.item} className="border-b border-line">
                <th scope="row" className="py-3.5 pe-4 text-start font-semibold text-heading">{row.item}</th>
                <td className="py-3.5 pe-4 text-muted">{row.period}</td>
                <td className="py-3.5 text-2xs text-muted">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <p className="eyebrow">پیگیری خرابی</p>
          <h2 className="mt-3 text-h2 font-extrabold">از تماس تا تعویض</h2>
          <p className="mt-3 max-w-xs text-sm leading-7 text-muted">
            بیشتر خرابی‌ها با عیب‌یابی تلفنی حل می‌شود؛ چهار مرحله تا نتیجه.
          </p>
        </div>
        <div>
          <ol className="rule-list border-t border-line">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-4 py-3.5 text-sm leading-7 text-muted">
                <span className="num w-5 shrink-0 text-2xs font-semibold text-accent">
                  {index + 1}.
                </span>
                {step}
              </li>
            ))}
          </ol>

          <h2 className="mt-9 text-sm font-bold text-heading">موارد خارج از گارانتی</h2>
          <ul className="mt-2 space-y-1.5 text-sm leading-7 text-muted">
            {[
              "آسیب فیزیکی ناشی از ضربه، رطوبت، آتش یا نصب نامناسب",
              "استفاده با باتری یا پنل ناسازگار و خارج از مشخصات دیتاشیت",
              "دستکاری، باز کردن بدنه یا حذف پلمب توسط فرد غیرمجاز",
              "خرابی ناشی از نوسان شدید شبکه، صاعقه یا اتصال کوتاه خارجی",
              "مصرف در محیط با دمای بالاتر از حد مجاز یا تهویه ناکافی",
            ].map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden="true" className="text-warm">•</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <nav aria-label="صفحات مرتبط" className="mt-10 flex flex-wrap gap-3 border-t border-line pt-6">
        <Link href="/shipping" className="btn btn-outline">شرایط ارسال</Link>
        <Link href="/returns" className="btn btn-outline">بازگشت کالا</Link>
        <Link href="/contact" className="btn btn-outline">تماس با پشتیبانی</Link>
      </nav>
    </div>
  );
}
