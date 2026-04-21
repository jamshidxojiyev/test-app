import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { mockSales } from "../../constants";
import type { Sale } from "../../interfaces";
import type { RootState } from "../store";

type SalesState = {
  items: Sale[];
};

const initialState: SalesState = {
  items: mockSales,
};

export const salesSlice = createSlice({
  name: "sales",
  initialState,
  reducers: {
    addSale: (state, action: PayloadAction<Sale>) => {
      state.items.unshift(action.payload);
    },
    updateSale: (state, action: PayloadAction<Sale>) => {
      const idx = state.items.findIndex((s) => s.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteSale: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((s) => s.id !== action.payload);
    },
  },
});

export const { addSale, updateSale, deleteSale } = salesSlice.actions;

export const selectSales = (state: RootState) => state.sales.items;

export const salesReducer = salesSlice.reducer;
