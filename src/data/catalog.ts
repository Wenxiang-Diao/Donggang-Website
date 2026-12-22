import { z } from "astro/zod";
import { existsSync } from "node:fs";
export const categories = {
  tools: "旋转式气动工具",
  pump: "真空泵",
  motor: "气动马达",
};
const photo = z.object({
  src: z
    .string()
    .regex(/^\/images\/[\w./-]+$/)
    .refine((path) => existsSync("public" + path), "图片不存在"),
  crop: z.enum(["left", "right"]).optional(),
});
const product = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    category: z.enum(["tools", "pump", "motor"]),
    name: z.string().trim().min(1),
    use: z.string().trim().min(1),
    images: z.array(photo).min(1),
    order: z.number(),
  })
  .strict();
export type Product = z.infer<typeof product>;
const records = import.meta.glob("./products/*.json", {
  eager: true,
  import: "default",
});
export const products = Object.values(records)
  .map((item) => product.parse(item))
  .sort((a, b) => a.order - b.order);
if (new Set(products.map((p) => p.id)).size !== products.length)
  throw Error("产品标识重复");
