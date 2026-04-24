import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { initialProductUnits } from "../../constants";
import type { IProductUnit } from "../../interfaces";
import { parseLocalStorage } from "../../utils";
import type { RootState } from "../store";

const STORAGE_KEY = "units";

interface UnitsState {
  items: IProductUnit[];
}

const persist = (items: IProductUnit[]) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

const initialState: UnitsState = {
  items:
    parseLocalStorage<IProductUnit[]>({ key: STORAGE_KEY }) ??
    initialProductUnits,
};

export const unitsSlice = createSlice({
  name: "units",
  initialState,
  reducers: {
    addUnit: (state, action: PayloadAction<IProductUnit>) => {
      state.items.push(action.payload);
      persist(state.items);
    },
    updateUnit: (state, action: PayloadAction<IProductUnit>) => {
      const idx = state.items.findIndex((u) => u.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = action.payload;
        persist(state.items);
      }
    },
    deleteUnit: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((u) => u.id !== action.payload);
      persist(state.items);
    },
  },
});

export const { addUnit, updateUnit, deleteUnit } = unitsSlice.actions;

export const selectUnits = (state: RootState) => state.units.items;

export const unitsReducer = unitsSlice.reducer;
