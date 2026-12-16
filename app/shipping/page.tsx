import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHeader } from "@/components/PageHeader";
import { site } from "@/content/site";
import { breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "ارسال و تحویل کالا؛ تهران و سراسر کشور",
  description:
    "روش‌های ارسال اینورتر، باتری و پنل خورشیدی از تهران: پیک تهران، باربری و تیپاکس. زمان تحویل، هزینه و شرایط بسته‌بندی و خسارت.",
  path: "/shipping",
});

const methods = [
  {
    title: "پیک اختصاصی تهران",
    time: "همان روز یا روز کاری بعد",
    note: "برای سفارش‌های ثبت‌شده تا ساعت ۱۳",
  },
  {
    title: "تیپاکس / پست پیشتاز",
    time: "۲ تا ۳ روز کاری",
    note: "برای اینورترهای سبک و لوازم جانبی",
  },
  {
    title: "باربری",
    time: "۲ تا ۴ روز کاری",
    note: "برای پنل، باتری و محموله‌های سنگین با بسته‌بندی چوبی",
  },
  {
    title: "تحویل حضوری",
    time: "با هماهنگی قبلی",
    note: "در انبار تهران، در ساعات کاری",
  },
];

export default function ShippingPage() {
  const breadcrumbs = [
    { name: "خانه", path: "/" },
    { name: "ارسال", path: "/shipping" },
  ];

  return (
    <div className="container-page py-8 md:py-10">
      <JsonLd data={breadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow="از انبار تهران"
        title="ارسال و تحویل"
        lede="سفارش‌ها از انبار تهران ارسال می‌شوند. دستگاه‌های سنگین مثل اینورتر هیبرید و باتری با بسته‌بندی ضربه‌گیر و در صورت نیاز جعبه چوبی ارسال می‌شوند."
      />

      <section className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius-tile)] bg-line sm:grid-cols-2">
        {methods.map((method) => (
          <div key={method.title} className="bg-canvas p-5 transition-colors hover:bg-paper sm:p-6">
            <h2 className="text-sm font-bold text-heading">{method.title}</h2>
            <p className="mt-2 text-sm font-semibold text-accent">{method.time}</p>
            <p className="mt-1 text-xs leading-6 text-muted">{method.note}</p>
          </div>
        ))}
      </section>

      <div className="prose-fa mt-12">
        <h2>هزینه ارسال</h2>
        <p>
          هزینه ارسال بر اساس وزن، حجم و شهر مقصد محاسبه و پیش از ارسال اعلام می‌شود. برای سفارش‌های
          بزرگ و پروژه‌ای، هزینه حمل با باربری انتخابی مشتری و به‌صورت پس‌کرایه محاسبه می‌شود.
        </p>

        <h2>بسته‌بندی و خسارت</h2>
        <p>
          هنگام تحویل، بسته را از نظر سالم بودن ظاهری بررسی کنید. اگر آسیب دیدگی محسوس بود، تحویل
          نگیرید و همان لحظه با ما تماس بگیرید. برای محموله‌های باربری، باز کردن و بررسی اولیه در
          حضور مأمور توصیه می‌شود.
        </p>

        <h2>پیگیری سفارش</h2>
        <p>
          پس از ثبت سفارش، کد رهگیری یا شماره باربری برای شما ارسال می‌شود. برای هماهنگی تحویل و
          تغییر آدرس با <span className="phone">{site.phoneDisplay}</span> تماس بگیرید.
        </p>
      </div>

      <nav aria-label="صفحات مرتبط" className="mt-10 flex flex-wrap gap-3 border-t border-line pt-6">
        <Link href="/returns" className="btn btn-outline">بازگشت کالا</Link>
        <Link href="/warranty" className="btn btn-outline">گارانتی</Link>
        <Link href="/contact" className="btn btn-outline">تماس با ما</Link>
      </nav>
    </div>
  );
}
