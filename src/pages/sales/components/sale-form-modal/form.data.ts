import type { IFormFieldConfig } from "../../../../components";
import type { IProductUnit, Product } from "../../../../interfaces";
import { getUnitLabel } from "../../../../constants";
import { formatNumber } from "../../../../utils";

export const buildSaleFields = (
  products: Product[],
  units: IProductUnit[],
  selectedProduct?: Product,
): IFormFieldConfig[] => [
  {
    type: "select",
    id: "s-product",
    name: "productId",
    label: "Mahsulot",
    options:
      products.length === 0
        ? [{ value: "", label: "Mahsulot yo'q" }]
        : products.map((p) => ({
            value: String(p.id),
            label: `${p.name} — qoldiq: ${formatNumber(p.stock)} ${getUnitLabel(units, p.unit)}`,
          })),
    columnProps: { size: 12, difference: 0 },
  },
  {
    type: "input",
    id: "s-qty",
    name: "quantity",
    label: `Soni${selectedProduct ? ` (${getUnitLabel(units, selectedProduct.unit)})` : ""}`,
    inputType: "number",
    min: 0,
    placeholder: "0",
    columnProps: { size: { xs: 12, md: 6 }, difference: { xs: 0, md: 6 } },
  },
  {
    type: "input",
    id: "s-price",
    name: "unitPrice",
    label: "Birlik narxi (so'm)",
    inputType: "number",
    min: 0,
    placeholder: "0",
    columnProps: { size: { xs: 12, md: 6 }, difference: { xs: 0, md: 6 } },
  },
  {
    type: "input",
    id: "s-date",
    name: "date",
    label: "Sana",
    inputType: "date",
    columnProps: { size: 12, difference: 0 },
  },
  {
    type: "input",
    id: "s-note",
    name: "note",
    label: "Izoh (ixtiyoriy)",
    placeholder: "Qo'shimcha izoh",
    columnProps: { size: 12, difference: 0 },
  },
];
