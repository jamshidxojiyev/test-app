import type { IProductUnit } from "../interfaces";

export const initialProductUnits: IProductUnit[] = [
  { id: 1, value: "dona", label: "dona" },
  { id: 2, value: "qop", label: "qop" },
  { id: 3, value: "tonna", label: "tonna" },
  { id: 4, value: "kg", label: "kg" },
  { id: 5, value: "metr", label: "metr" },
  { id: 6, value: "metr_kv", label: "m²" },
  { id: 7, value: "metr_kub", label: "m³" },
  { id: 8, value: "litr", label: "litr" },
  { id: 9, value: "quti", label: "quti" },
  { id: 10, value: "paket", label: "paket" },
];

export const getUnitLabel = (
  list: IProductUnit[],
  value: string,
): string => list.find((u) => u.value === value)?.label ?? value;
