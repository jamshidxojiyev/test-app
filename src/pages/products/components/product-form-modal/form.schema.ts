import { z } from "zod";
import type { Product } from "../../../../interfaces";
import { createZodValidator } from "../../../../utils";

export type FormState = {
  name: string;
  brend: string;
  sku: string;
  category: string;
  unit: string;
  stock: string;
  costPrice: string;
  sellPrice: string;
};

export const initialForm = (
  defaultCategory: string,
  defaultUnit: string,
): FormState => ({
  name: "",
  brend: "",
  sku: "",
  category: defaultCategory,
  unit: defaultUnit,
  stock: "",
  costPrice: "",
  sellPrice: "",
});

export const toFormState = (product: Product): FormState => ({
  name: product.name,
  brend: product.brend,
  sku: product.sku,
  category: product.category,
  unit: product.unit,
  stock: String(product.stock),
  costPrice: String(product.costPrice),
  sellPrice: String(product.sellPrice),
});

const isNonNegativeNumber = (value: string) => {
  if (value === "") return true;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0;
};

export const productSchema = z.object({
  name: z.string().trim().min(1, "Nom majburiy"),
  brend: z.string(),
  sku: z.string().trim().min(1, "SKU majburiy"),
  category: z.string().min(1, "Kategoriya tanlang"),
  unit: z.string().min(1, "O'lchov birligi tanlang"),
  stock: z.string().refine(isNonNegativeNumber, "Soni noto'g'ri"),
  costPrice: z
    .string()
    .refine(isNonNegativeNumber, "Olingan narx noto'g'ri"),
  sellPrice: z
    .string()
    .refine(isNonNegativeNumber, "Sotuv narxi noto'g'ri"),
});

export const validateProductForm = createZodValidator<FormState>(productSchema);
