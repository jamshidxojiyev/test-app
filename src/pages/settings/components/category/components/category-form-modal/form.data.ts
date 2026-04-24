import { IFormFieldConfig } from "../../../../../../components";

export const categoryFields: readonly IFormFieldConfig[] = [
  {
    type: "input",
    id: "c-label",
    name: "label",
    label: "Nomi",
    placeholder: "Masalan: Sement",
    columnProps: { size: 12, difference: 0 },
  },
  {
    type: "input",
    id: "c-value",
    name: "value",
    label: "Kalit (value)",
    placeholder: "masalan: sement",
    columnProps: { size: 12, difference: 0 },
  },
];
