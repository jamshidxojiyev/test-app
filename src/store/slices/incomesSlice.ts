import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { mockIncomes } from "../../constants";
import type { Income } from "../../interfaces";
import type { RootState } from "../store";

type IncomesState = {
  items: Income[];
};

const initialState: IncomesState = {
  items: mockIncomes,
};

export const incomesSlice = createSlice({
  name: "incomes",
  initialState,
  reducers: {
    addIncome: (state, action: PayloadAction<Income>) => {
      state.items.unshift(action.payload);
    },
    updateIncome: (state, action: PayloadAction<Income>) => {
      const idx = state.items.findIndex((i) => i.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteIncome: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
  },
});

export const { addIncome, updateIncome, deleteIncome } = incomesSlice.actions;

export const selectIncomes = (state: RootState) => state.incomes.items;

export const incomesReducer = incomesSlice.reducer;
