import type { IFormFieldConfig } from "../../../../components";
import type { ICategory, IProductUnit } from "../../../../interfaces";

export const buildProductFields = (
  categories: ICategory[],
  units: IProductUnit[],
): IFormFieldConfig[] => [
  {
    type: "input",
    id: "p-name",
    name: "name",
    label: "Tovar nomi",
    placeholder: "Masalan: Sement M-400 50kg",
    columnProps: { size: 12, difference: 0 },
  },
  {
    type: "input",
    id: "p-brend",
    name: "brend",
    label: "Brend",
    placeholder: "Masalan: Akhangar",
    columnProps: { size: 12, difference: 0 },
  },
  {
    type: "input",
    id: "p-sku",
    name: "sku",
    label: "SKU / Barcode",
    placeholder: "Masalan: CEM-400-50",
    columnProps: { size: 12, difference: 0 },
  },
  {
    type: "select",
    id: "p-category",
    name: "category",
    label: "Kategoriya",
    options:
      categories.length === 0
        ? [{ value: "", label: "Kategoriyalar yo'q" }]
        : categories.map((c) => ({ value: c.value, label: c.label })),
    columnProps: { size: 12, difference: 0 },
  },
  {
    type: "select",
    id: "p-unit",
    name: "unit",
    label: "O'lchov birligi",
    options:
      units.length === 0
        ? [{ value: "", label: "Birliklar yo'q" }]
        : units.map((u) => ({ value: u.value, label: u.label })),
    columnProps: { size: { xs: 12, md: 6 }, difference: { xs: 0, md: 6 } },
  },
  {
    type: "input",
    id: "p-stock",
    name: "stock",
    label: "Qoldiq",
    inputType: "number",
    min: 0,
    placeholder: "0",
    columnProps: { size: { xs: 12, md: 6 }, difference: { xs: 0, md: 6 } },
  },
  {
    type: "input",
    id: "p-cost",
    name: "costPrice",
    label: "Olingan narxi (so'm)",
    inputType: "number",
    min: 0,
    placeholder: "0",
    columnProps: { size: { xs: 12, md: 6 }, difference: { xs: 0, md: 6 } },
  },
  {
    type: "input",
    id: "p-sell",
    name: "sellPrice",
    label: "Sotiladigan narxi (so'm)",
    inputType: "number",
    min: 0,
    placeholder: "0",
    columnProps: { size: { xs: 12, md: 6 }, difference: { xs: 0, md: 6 } },
  },
];
