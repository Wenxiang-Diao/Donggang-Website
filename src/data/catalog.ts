import { z } from "astro/zod";
import { existsSync } from "node:fs";
import devices from "./categories.json";
export { devices };
export const categories: Record<string, string> = Object.fromEntries(
  devices.map((d) => [d.id, d.name]),
);
if (Object.keys(categories).length !== devices.length)
  throw Error("产品分类标识重复");
for (const device of devices) {
  if (!existsSync("public" + device.image))
    throw Error("缺少分类图 " + device.name);
}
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
    category: z
      .string()
      .refine((key) => Object.hasOwn(categories, key), "未知产品分类"),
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
