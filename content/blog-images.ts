export type BlogImage = {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  width: number;
  height: number;
};

export const blogImages: Record<string, BlogImage> = {
  "inverter-buying-guide": {
    src: "/stock/blog-solar-inverter.jpg",
    alt: "چند اینورتر خورشیدی نصب‌شده روی دیوار؛ نمونه‌هایی برای انتخاب اینورتر مناسب",
    caption: "انتخاب اینورتر خورشیدی بر اساس توان، نوع سیستم و کیفیت ساخت",
    credit: "Photo by tjg_3d on Pixabay",
    width: 1280,
    height: 960,
  },
  "hybrid-vs-on-grid-vs-off-grid": {
    src: "/stock/rooftop-solar.jpg",
    alt: "خانه با پنل‌های خورشیدی روی سقف در طبیعت؛ مقایسه سیستم هیبریدی، آنگرید و آفگرید",
    caption: "نوع اینورتر تعیین می‌کند برق خانه به باتری، شبکه یا هر دو متصل باشد",
    credit: "Photo by RoyBuri on Pixabay",
    width: 1280,
    height: 853,
  },
  "growatt-inverter-models": {
    src: "/stock/solar-technician.jpg",
    alt: "نصب پنل و تجهیزات خورشیدی روی سقف خانه توسط تکنسین؛ معرفی اینورترهای گرووات",
    caption: "مدل اینورتر گرووات را بر اساس توان، تعداد MPPT و نوع سیستم انتخاب کنید",
    credit: "Photo by MariaGodfrida on Pixabay",
    width: 1280,
    height: 960,
  },
  "choose-lithium-battery": {
    src: "/stock/blog-lithium-battery.jpg",
    alt: "باتری لیتیومی خورشیدی با نشان Li؛ راهنمای انتخاب ظرفیت، چرخه و BMS",
    caption: "در انتخاب باتری لیتیوم به ظرفیت مفید، عمق دشارژ و BMS توجه کنید",
    credit: "Photo by Finnrich on Pixabay",
    width: 1280,
    height: 720,
  },
  "how-many-solar-panels": {
    src: "/stock/blog-solar-panels-roof.jpg",
    alt: "پنل‌های خورشیدی روی شیروانی خانه؛ محاسبه تعداد پنل مورد نیاز خانه",
    caption: "تعداد پنل به مصرف ماهانه، توان پنل و فضای سقف بستگی دارد",
    credit: "Photo by AS_Photography on Pixabay",
    width: 1280,
    height: 853,
  },
  "calculate-inverter-capacity": {
    src: "/stock/blog-electrical-engineer.jpg",
    alt: "کارشناس فنی روی سقف پوشیده از پنل خورشیدی؛ محاسبه توان اینورتر مناسب خانه",
    caption: "توان اینورتر باید مجموع توان هم‌زمان لوازم و پنل‌ها را پوشش دهد",
    credit: "Photo by This_is_Engineering on Pixabay",
    width: 1280,
    height: 854,
  },
};

export function getBlogImage(slug: string): BlogImage | undefined {
  return blogImages[slug];
}
