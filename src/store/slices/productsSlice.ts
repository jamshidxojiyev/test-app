import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { mockProducts } from "../../constants";
import type { Product } from "../../interfaces";
import type { RootState } from "../store";

type ProductsState = {
  items: Product[];
};

const initialState: ProductsState = {
  items: mockProducts,
};

export const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      state.items.unshift(action.payload);
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const idx = state.items.findIndex((p) => p.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteProduct: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
    adjustStock: (
      state,
      action: PayloadAction<{ productId: number; delta: number }>,
    ) => {
      const { productId, delta } = action.payload;
      const product = state.items.find((p) => p.id === productId);
      if (product) {
        product.stock += delta;
        product.updatedAt = new Date().toISOString();
      }
    },
  },
});

export const { addProduct, updateProduct, deleteProduct, adjustStock } =
  productsSlice.actions;

export const selectProducts = (state: RootState) => state.products.items;
export const selectProductById = (id: number) => (state: RootState) =>
  state.products.items.find((p) => p.id === id);
export const selectLowStockProducts = (state: RootState) =>
  state.products.items.filter((p) => p.stock < p.minStock);

export const productsReducer = productsSlice.reducer;
