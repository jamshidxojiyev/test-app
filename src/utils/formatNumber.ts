export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat("uz-UZ").format(value);
};

export const formatMoney = (value: number, suffix = "so'm"): string => {
  return `${formatNumber(value)} ${suffix}`;
};
