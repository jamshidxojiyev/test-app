import type { ICategory } from "../interfaces";

export const initialCategories: ICategory[] = [
  { id: 1, value: "sement", label: "Sement" },
  { id: 2, value: "metal", label: "Metal / Armatura" },
  { id: 3, value: "yogoch", label: "Yog'och" },
  { id: 4, value: "kafel", label: "Kafel / Plitka" },
  { id: 5, value: "boyoq", label: "Bo'yoq" },
  { id: 6, value: "santexnika", label: "Santexnika" },
  { id: 7, value: "elektr", label: "Elektr" },
  { id: 8, value: "asbob", label: "Asbob" },
  { id: 9, value: "inert", label: "Inert materiallar" },
  { id: 10, value: "boshqa", label: "Boshqa" },
];

export const getCategoryLabel = (
  list: ICategory[],
  value: string,
): string => list.find((c) => c.value === value)?.label ?? value;
