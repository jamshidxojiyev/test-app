import type { IProductUnit } from "../interfaces";

export const getUnitLabel = (
  list: IProductUnit[],
  value: string,
): string => list.find((u) => u.value === value)?.label ?? value;
