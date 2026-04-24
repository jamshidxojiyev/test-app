import type { IFormFieldConfig } from "../../../../components";
import type { IProductUnit, Product } from "../../../../interfaces";
import { getUnitLabel } from "../../../../constants";

export const buildIncomeFields = (
  products: Product[],
  units: IProductUnit[],
  selectedProduct?: Product,
): IFormFieldConfig[] => [
  {
    type: "select",
    id: "i-product",
    name: "productId",
    label: "Mahsulot",
    options:
      products.length === 0
        ? [{ value: "", label: "Mahsulot yo'q" }]
        : products.map((p) => ({
            value: String(p.id),
            label: `${p.name} (${p.sku})`,
          })),
    columnProps: { size: 12, difference: 0 },
  },
  {
    type: "input",
    id: "i-qty",
    name: "quantity",
    label: `Soni${selectedProduct ? ` (${getUnitLabel(units, selectedProduct.unit)})` : ""}`,
    inputType: "number",
    min: 0,
    placeholder: "0",
    columnProps: { size: { xs: 12, md: 6 }, difference: { xs: 0, md: 6 } },
  },
  {
    type: "input",
    id: "i-cost",
    name: "unitCost",
    label: "Birlik narxi (so'm)",
    inputType: "number",
    min: 0,
    placeholder: "0",
    columnProps: { size: { xs: 12, md: 6 }, difference: { xs: 0, md: 6 } },
  },
  {
    type: "input",
    id: "i-date",
    name: "date",
    label: "Sana",
    inputType: "date",
    columnProps: { size: 12, difference: 0 },
  },
  {
    type: "input",
    id: "i-note",
    name: "note",
    label: "Izoh (ixtiyoriy)",
    placeholder: "Qo'shimcha izoh",
    columnProps: { size: 12, difference: 0 },
  },
];
