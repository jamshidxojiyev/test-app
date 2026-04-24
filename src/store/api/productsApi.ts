import { baseApi } from "./baseApi";
import type { Product, ProductBody } from "../../interfaces";

interface ProductListResponse {
  data: Product[];
}

interface ProductItemResponse {
  data: Product;
}

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => "/products?limit=100",
      transformResponse: (r: ProductListResponse) => r.data,
      providesTags: (result) =>
        result
          ? [
              ...result.map((p) => ({ type: "Product" as const, id: p.id })),
              { type: "Product" as const, id: "LIST" },
            ]
          : [{ type: "Product" as const, id: "LIST" }],
    }),
    createProduct: builder.mutation<Product, ProductBody>({
      query: (body) => ({ url: "/products", method: "POST", body }),
      transformResponse: (r: ProductItemResponse) => r.data,
      invalidatesTags: [
        { type: "Product", id: "LIST" },
        { type: "Stats", id: "ALL" },
      ],
    }),
    updateProduct: builder.mutation<
      Product,
      { id: string; body: Partial<ProductBody> }
    >({
      query: ({ id, body }) => ({
        url: `/products/${id}`,
        method: "PUT",
        body,
      }),
      transformResponse: (r: ProductItemResponse) => r.data,
      invalidatesTags: (_r, _e, arg) => [
        { type: "Product", id: arg.id },
        { type: "Product", id: "LIST" },
        { type: "Stats", id: "ALL" },
      ],
    }),
    deleteProduct: builder.mutation<void, string>({
      query: (id) => ({ url: `/products/${id}`, method: "DELETE" }),
      invalidatesTags: (_r, _e, id) => [
        { type: "Product", id },
        { type: "Product", id: "LIST" },
        { type: "Stats", id: "ALL" },
      ],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
