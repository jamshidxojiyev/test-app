export interface ICategory {
  id: number;
  value: string;
  label: string;
}

export interface IProductUnit {
  id: number;
  value: string;
  label: string;
}

export type Category = string;
export type ProductUnit = string;

export interface Product {
  id: number;
  name: string;
  brend: string;
  sku: string;
  category: Category;
  unit: ProductUnit;
  stock: number;
  minStock: number;
  costPrice: number;
  sellPrice: number;
  createdAt: string;
  updatedAt: string;
}

export interface Income {
  id: number;
  productId: number;
  productName: string;
  unit: ProductUnit;
  quantity: number;
  unitCost: number;
  totalAmount: number;
  date: string;
  note?: string;
}

export interface Sale {
  id: number;
  productId: number;
  productName: string;
  unit: ProductUnit;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  date: string;
  note?: string;
}
