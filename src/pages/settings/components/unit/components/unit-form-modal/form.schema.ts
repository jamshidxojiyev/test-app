import { z } from "zod";
import { IProductUnit } from "../../../../../../interfaces";
import { createZodValidator } from "../../../../../../utils";

export type FormState = {
  value: string;
  label: string;
};

export const initialForm: FormState = {
  value: "",
  label: "",
};

export const toFormState = (unit: IProductUnit): FormState => ({
  value: unit.value,
  label: unit.label,
});

export const unitSchema = z.object({
  value: z
    .string()
    .trim()
    .min(1, "Qiymatni kiriting")
    .regex(
      /^[a-z0-9_]+$/,
      "Faqat kichik lotin harflari, raqamlar va _ ishlatiladi",
    ),
  label: z.string().trim().min(1, "Nomini kiriting"),
});

export const validateUnitForm = createZodValidator<FormState>(unitSchema);
