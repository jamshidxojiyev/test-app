import { IFormFieldConfig } from "../../../../../../components";

export const unitFields: readonly IFormFieldConfig[] = [
  {
    type: "input",
    id: "u-label",
    name: "label",
    label: "Nomi",
    placeholder: "Masalan: kg",
    columnProps: { size: 12, difference: 0 },
  },
  {
    type: "input",
    id: "u-value",
    name: "value",
    label: "Kalit (value)",
    placeholder: "masalan: kg",
    columnProps: { size: 12, difference: 0 },
  },
];
