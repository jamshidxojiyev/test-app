import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { initialCategories } from "../../constants";
import type { ICategory } from "../../interfaces";
import { parseLocalStorage } from "../../utils";
import type { RootState } from "../store";

const STORAGE_KEY = "categories";

interface CategoriesState {
  items: ICategory[];
}

const persist = (items: ICategory[]) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

const initialState: CategoriesState = {
  items:
    parseLocalStorage<ICategory[]>({ key: STORAGE_KEY }) ?? initialCategories,
};

export const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    addCategory: (state, action: PayloadAction<ICategory>) => {
      state.items.push(action.payload);
      persist(state.items);
    },
    updateCategory: (state, action: PayloadAction<ICategory>) => {
      const idx = state.items.findIndex((c) => c.id === action.payload.id);
      if (idx !== -1) {
        state.items[idx] = action.payload;
        persist(state.items);
      }
    },
    deleteCategory: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((c) => c.id !== action.payload);
      persist(state.items);
    },
  },
});

export const { addCategory, updateCategory, deleteCategory } =
  categoriesSlice.actions;

export const selectCategories = (state: RootState) => state.categories.items;

export const categoriesReducer = categoriesSlice.reducer;
