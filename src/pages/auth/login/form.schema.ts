import { z } from "zod";
import { createZodValidator } from "../../../utils";

export const loginSchema = z.object({
  email: z
    .email("Email format noto'g'ri")
    .min(5, "Emailni to'ldiring"),
  password: z
    .string()
    .min(6, "Parolni to'ldiring! Kamida 6 ta belgi bo'lishi kerak")
    .max(100, "Parol uzunligi 100 ta belgidan oshmasligi kerak"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const validateLoginForm =
  createZodValidator<LoginFormValues>(loginSchema);
