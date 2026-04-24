import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const API_URL =
  process.env.REACT_APP_API_URL ?? "http://localhost:5000/api";

export const TOKEN_STORAGE_KEY = "token";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: (headers) => {
      const token = localStorage.getItem(TOKEN_STORAGE_KEY);
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: [
    "Product",
    "Income",
    "Sale",
    "Category",
    "Unit",
    "Auth",
    "Stats",
  ],
  endpoints: () => ({}),
});
