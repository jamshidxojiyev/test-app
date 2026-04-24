import { z } from "zod";
import type { Sale } from "../../../../interfaces";
import { createZodValidator } from "../../../../utils";

export type FormState = {
  productId: string;
  quantity: string;
  unitPrice: string;
  date: string;
  note: string;
};

const todayISO = () => new Date().toISOString().slice(0, 10);

export const initialForm = (
  defaultProductId: number | null,
  defaultPrice: number | null,
): FormState => ({
  productId: defaultProductId !== null ? String(defaultProductId) : "",
  quantity: "",
  unitPrice: defaultPrice !== null ? String(defaultPrice) : "",
  date: todayISO(),
  note: "",
});

export const toFormState = (sale: Sale): FormState => ({
  productId: String(sale.productId),
  quantity: String(sale.quantity),
  unitPrice: String(sale.unitPrice),
  date: sale.date,
  note: sale.note ?? "",
});

const isPositiveNumber = (value: string) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0;
};

const isNonNegativeNumber = (value: string) => {
  if (value === "") return false;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0;
};

export const saleSchema = z.object({
  productId: z.string().min(1, "Mahsulot tanlang"),
  quantity: z.string().refine(isPositiveNumber, "Soni noto'g'ri"),
  unitPrice: z
    .string()
    .refine(isNonNegativeNumber, "Birlik narxi noto'g'ri"),
  date: z.string().min(1, "Sana majburiy"),
  note: z.string(),
});

export const validateSaleForm = createZodValidator<FormState>(saleSchema);
