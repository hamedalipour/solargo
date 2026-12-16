export const site = {
  name: "Solar Go",
  latinName: "Solar Energy Store",
  tagline: "خرید اینورتر خورشیدی با قیمت شفاف",
  description:
    "فروش اینورتر خورشیدی آنگرید، آفگرید و هیبریدی از برندهای گرووات، دایو، هوآوی، گودوی و سافار با گارانتی رسمی، قیمت روز و مشاوره فنی پیش از خرید.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://solargo.ir",
  locale: "fa_IR",
  phone: "+989116710731",
  phoneDisplay: "۰۹۱۱۶۷۱۰۷۳۱",
  whatsapp: "https://wa.me/989116710731",
  telegram: "https://t.me/solargo",
  bale: "https://ble.ir/+989116710731",
  email: "info@solargo.ir",
  address: {
    street: "خیابان ولیعصر، بالاتر از پارک ساعی، پلاک ۱۲۰",
    city: "تهران",
    region: "تهران",
    postalCode: "1434793461",
    country: "IR",
  },
  hours: "شنبه تا پنجشنبه، ۹ تا ۱۸",
  priceNote:
    "قیمت‌ها به‌صورت دوره‌ای بازبینی می‌شوند. برای فاکتور رسمی و موجودی لحظه‌ای، استعلام بگیرید.",
  warrantyNote: "گارانتی تعویض/تعمیر شرکتی بر اساس شرایط اعلام‌شده هر برند.",
} as const;

export const navigation = [
  { href: "/inverter", label: "اینورتر خورشیدی" },
  { href: "/battery", label: "باتری" },
  { href: "/panel", label: "پنل خورشیدی" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس" },
] as const;
