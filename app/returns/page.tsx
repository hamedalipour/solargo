import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/content/site";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "شرایط بازگشت و تعویض کالا",
  description:
    "شرایط بازگشت کالا در ماندگار انرژی تابان: مهلت ۷ روزه، وضعیت بسته‌بندی، کالاهای غیرقابل بازگشت و مراحل ثبت درخواست.",
  path: "/returns",
});

export default function ReturnsPage() {
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "بازگشت کالا", path: "/returns" },
  ];

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow="۷ روز مهلت بازگشت"
        title="بازگشت و تعویض کالا"
        lede="اگر کالا با سفارش شما متفاوت بود یا در بازه مجاز پشیمان شدید، تا ۷ روز پس از تحویل می‌توانید درخواست بازگشت ثبت کنید؛ به شرطی که کالا استفاده نشده و بسته‌بندی سالم باشد."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <div>
          <p className="eyebrow">مراحل</p>
          <h2 className="mt-3 text-h2 font-extrabold">چطور ثبت می‌شود؟</h2>
          <ol className="rule-list mt-5 border-t border-line">
            {[
              `تماس با ${site.phoneDisplay} یا ارسال پیام و اعلام شماره سفارش و دلیل بازگشت.`,
              "بررسی اولیه توسط کارشناس و تأیید شرایط.",
              "ارسال کالا به انبار با هماهنگی قبلی؛ هزینه ارسال برگشت در خریدهای اشتباه از طرف ما است.",
              "بررسی کالا و بازگشت وجه یا تعویض، حداکثر تا ۷۲ ساعت کاری پس از تأیید.",
            ].map((step, index) => (
              <li key={step} className="flex gap-4 py-3.5 text-sm leading-7 text-muted">
                <span className="num w-5 shrink-0 text-2xs font-semibold text-accent">
                  {index + 1}.
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-bold text-heading">شرایط پذیرش بازگشت</h2>
            <ul className="mt-2 space-y-1.5 text-sm leading-7 text-muted">
              {[
                "حداکثر ۷ روز از تاریخ تحویل",
                "سالم بودن بسته‌بندی، پلمب و لوازم همراه (کابل، براکت، دفترچه)",
                "عدم نصب، سیم‌کشی یا تغییر تنظیمات کارخانه",
                "ارائه فاکتور یا شماره سفارش",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-accent">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold text-heading">غیرقابل بازگشت</h2>
            <ul className="mt-2 space-y-1.5 text-sm leading-7 text-muted">
              {[
                "کالای نصب‌شده یا دارای اثر سیم‌کشی و پیچ‌گوشتی",
                "کالای آسیب‌دیده به دلیل نصب یا نگهداری نامناسب",
                "محصولات سفارشی‌سازی‌شده یا سفارش پروژه‌ای",
                "کالای خریداری‌شده در حراج یا با تخفیف ویژه (طبق درج در فاکتور)",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-warm">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="sm:col-span-2 sm:border-t sm:border-line sm:pt-5">
            <h2 className="text-sm font-bold text-heading">کالای معیوب در بدو تحویل</h2>
            <p className="mt-2 text-sm leading-8 text-muted">
              اگر کالا در همان روزهای اول ایراد فنی داشت، ابتدا عیب‌یابی تلفنی انجام می‌شود؛ بسیاری
              از مشکلات به پیکربندی یا باتری مربوط است. اگر ایراد سخت‌افزاری تأیید شد، تعویض یا تعمیر
              طبق شرایط <Link href="/warranty" className="link-underline">گارانتی</Link> انجام می‌شود.
            </p>
          </div>
        </div>
      </div>

      <nav aria-label="صفحات مرتبط" className="mt-10 flex flex-wrap gap-3 border-t border-line pt-6">
        <Link href="/shipping" className="btn btn-outline">شرایط ارسال</Link>
        <Link href="/faq" className="btn btn-outline">سوالات متداول</Link>
        <Link href="/contact" className="btn btn-outline">تماس با ما</Link>
      </nav>
    </div>
  );
}
