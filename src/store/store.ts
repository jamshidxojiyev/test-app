import { configureStore } from "@reduxjs/toolkit";

import {
  authReducer,
  categoriesReducer,
  incomesReducer,
  productsReducer,
  salesReducer,
  unitsReducer,
} from "./slices";

export const Store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    incomes: incomesReducer,
    sales: salesReducer,
    categories: categoriesReducer,
    units: unitsReducer,
  },
});

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;
