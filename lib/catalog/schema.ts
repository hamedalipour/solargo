import { z } from "zod";

export const inverterTypeSchema = z.enum(["on-grid", "off-grid", "hybrid"]);
export const categorySchema = z.enum(["inverter", "battery", "panel"]);

export const inverterTypeLabels: Record<z.infer<typeof inverterTypeSchema>, string> = {
  "on-grid": "آنگرید (متصل به شبکه)",
  "off-grid": "آفگرید (مستقل از شبکه)",
  hybrid: "هیبریدی (شبکه + باتری)",
};

export const categoryLabels: Record<z.infer<typeof categorySchema>, string> = {
  inverter: "اینورتر",
  battery: "باتری",
  panel: "پنل خورشیدی",
};

const specSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

const productImageSchema = z.object({
  src: z.string().startsWith("/products/"),
  alt: z.string().min(3),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export const productSchema = z
  .object({
    slug: z
      .string()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "اسلاگ باید لاتین، حروف کوچک و با خط تیره باشد"),
    category: categorySchema,
    brand: z.string().min(1),
    model: z.string().min(1),
    title: z.string().min(5),
    type: inverterTypeSchema.optional(),
    powerKw: z.number().positive().optional(),
    capacityKwh: z.number().positive().optional(),
    panelPowerW: z.number().positive().optional(),
    moduleEfficiency: z.number().min(10).max(30).optional(),
    phases: z.union([z.literal(1), z.literal(3)]).optional(),
    mppt: z.number().int().nonnegative().optional(),
    batteryVoltage: z.string().optional(),
    efficiency: z.number().min(80).max(100).optional(),
    warrantyYears: z.number().int().positive(),
    priceToman: z.number().int().positive(),
    inStock: z.boolean(),
    summary: z.string().min(20),
    highlights: z.array(z.string().min(3)).min(2).max(5),
    specs: z.array(specSchema).min(4),
    useCases: z.array(z.string()).default([]),
    image: productImageSchema.optional(),
    updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "تاریخ باید به شکل YYYY-MM-DD باشد"),
  })
  .superRefine((product, ctx) => {
    if (product.category === "inverter" && (!product.type || !product.powerKw || !product.phases)) {
      ctx.addIssue({
        code: "custom",
        path: ["type"],
        message: "هر اینورتر باید نوع، توان (kW) و تعداد فاز داشته باشد",
      });
    }
    if (product.category === "battery" && !product.capacityKwh) {
      ctx.addIssue({
        code: "custom",
        path: ["capacityKwh"],
        message: "هر باتری باید ظرفیت (kWh) داشته باشد",
      });
    }
    if (product.category === "panel" && !product.panelPowerW) {
      ctx.addIssue({
        code: "custom",
        path: ["panelPowerW"],
        message: "هر پنل باید توان (W) داشته باشد",
      });
    }
  });

export const brandSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().min(2),
  latinName: z.string().min(2),
  country: z.string().min(2),
  foundedYear: z.number().int().min(1900).max(2100).optional(),
  description: z.string().min(40),
  strengths: z.array(z.string().min(3)).min(2).max(5),
  serviceNote: z.string().min(20),
  accent: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});

export type Product = z.infer<typeof productSchema>;
export type ProductInput = z.input<typeof productSchema>;
export type Brand = z.infer<typeof brandSchema>;
export type InverterType = z.infer<typeof inverterTypeSchema>;
export type Category = z.infer<typeof categorySchema>;
