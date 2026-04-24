export interface ICategory {
  id: string;
  value: string;
  label: string;
}

export interface IProductUnit {
  id: string;
  value: string;
  label: string;
}

export type Category = string;
export type ProductUnit = string;

export interface Product {
  id: string;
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
  id: string;
  productId: string;
  productName: string;
  unit: ProductUnit;
  quantity: number;
  unitCost: number;
  totalAmount: number;
  date: string;
  note?: string;
}

export interface Sale {
  id: string;
  productId: string;
  productName: string;
  unit: ProductUnit;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  date: string;
  note?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
}

export type ProductBody = Omit<Product, "id" | "createdAt" | "updatedAt">;

export interface IncomeBody {
  productId: string;
  quantity: number;
  unitCost: number;
  date?: string;
  note?: string;
}

export interface SaleBody {
  productId: string;
  quantity: number;
  unitPrice: number;
  date?: string;
  note?: string;
}

export type CategoryBody = Omit<ICategory, "id">;
export type UnitBody = Omit<IProductUnit, "id">;
