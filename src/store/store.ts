import { configureStore } from "@reduxjs/toolkit";

import {
  authReducer,
  incomesReducer,
  productsReducer,
  salesReducer,
} from "./slices";

export const Store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    incomes: incomesReducer,
    sales: salesReducer,
  },
});

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;
