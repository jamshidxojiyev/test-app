import type { ICategory } from "../interfaces";

export const getCategoryLabel = (
  list: ICategory[],
  value: string,
): string => list.find((c) => c.value === value)?.label ?? value;
