import type { Category } from "../constants/categories";
import type { ProductUnit } from "../constants/units";

export type { Category, ProductUnit };

export interface Product {
  id: number;
  name: string;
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
