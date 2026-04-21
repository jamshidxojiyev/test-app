export const productUnits = [
  { value: "dona", label: "dona" },
  { value: "qop", label: "qop" },
  { value: "tonna", label: "tonna" },
  { value: "kg", label: "kg" },
  { value: "metr", label: "metr" },
  { value: "metr_kv", label: "m²" },
  { value: "metr_kub", label: "m³" },
  { value: "litr", label: "litr" },
  { value: "quti", label: "quti" },
  { value: "paket", label: "paket" },
] as const;

export type ProductUnit = (typeof productUnits)[number]["value"];

export const getUnitLabel = (value: ProductUnit): string =>
  productUnits.find((u) => u.value === value)?.label ?? value;
