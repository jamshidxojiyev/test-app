import type { IFormFieldConfig } from "../../../components";

export const loginFields: readonly IFormFieldConfig[] = [
  {
    type: "input",
    id: "email",
    name: "email",
    label: "Email",
    inputType: "email",
    autoComplete: "email",
    placeholder: "email@example.com",
  },
  {
    type: "input",
    id: "password",
    name: "password",
    label: "Parol",
    inputType: "password",
    autoComplete: "current-password",
    placeholder: "Parol kiriting",
  },
];
