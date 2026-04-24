import { z } from "zod";
import type { Income } from "../../../../interfaces";
import { createZodValidator } from "../../../../utils";

export type FormState = {
  productId: string;
  quantity: string;
  unitCost: string;
  date: string;
  note: string;
};

const todayISO = () => new Date().toISOString().slice(0, 10);

export const initialForm = (defaultProductId: number | null): FormState => ({
  productId: defaultProductId !== null ? String(defaultProductId) : "",
  quantity: "",
  unitCost: "",
  date: todayISO(),
  note: "",
});

export const toFormState = (income: Income): FormState => ({
  productId: String(income.productId),
  quantity: String(income.quantity),
  unitCost: String(income.unitCost),
  date: income.date,
  note: income.note ?? "",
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

export const incomeSchema = z.object({
  productId: z.string().min(1, "Mahsulot tanlang"),
  quantity: z.string().refine(isPositiveNumber, "Soni noto'g'ri"),
  unitCost: z
    .string()
    .refine(isNonNegativeNumber, "Birlik narxi noto'g'ri"),
  date: z.string().min(1, "Sana majburiy"),
  note: z.string(),
});

export const validateIncomeForm = createZodValidator<FormState>(incomeSchema);
