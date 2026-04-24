import { z } from "zod";
import type { FormikErrors } from "formik";

export const createZodValidator =
  <T extends object>(schema: z.ZodType) =>
  (values: T): FormikErrors<T> => {
    const result = schema.safeParse(values);
    if (result.success) return {};
    const errors: FormikErrors<T> = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0] as keyof T | undefined;
      if (key && !errors[key]) {
        (errors as Record<keyof T, string>)[key] = issue.message;
      }
    }
    return errors;
  };
