export const categories = [
  { value: "sement", label: "Sement" },
  { value: "metal", label: "Metal / Armatura" },
  { value: "yogoch", label: "Yog'och" },
  { value: "kafel", label: "Kafel / Plitka" },
  { value: "boyoq", label: "Bo'yoq" },
  { value: "santexnika", label: "Santexnika" },
  { value: "elektr", label: "Elektr" },
  { value: "asbob", label: "Asbob" },
  { value: "inert", label: "Inert materiallar" },
  { value: "boshqa", label: "Boshqa" },
] as const;

export type Category = (typeof categories)[number]["value"];

export const getCategoryLabel = (value: Category): string =>
  categories.find((c) => c.value === value)?.label ?? value;
