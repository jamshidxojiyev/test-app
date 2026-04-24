import { baseApi } from "./baseApi";
import type { Sale, SaleBody } from "../../interfaces";

export const salesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSales: builder.query<Sale[], void>({
      query: () => "/sales?limit=100",
      transformResponse: (r: { data: Sale[] }) => r.data,
      providesTags: (result) =>
        result
          ? [
              ...result.map((s) => ({ type: "Sale" as const, id: s.id })),
              { type: "Sale" as const, id: "LIST" },
            ]
          : [{ type: "Sale" as const, id: "LIST" }],
    }),
    createSale: builder.mutation<Sale, SaleBody>({
      query: (body) => ({ url: "/sales", method: "POST", body }),
      transformResponse: (r: { data: Sale }) => r.data,
      invalidatesTags: [
        { type: "Sale", id: "LIST" },
        { type: "Product", id: "LIST" },
        { type: "Stats", id: "ALL" },
      ],
    }),
    updateSale: builder.mutation<
      Sale,
      { id: string; body: Partial<SaleBody> }
    >({
      query: ({ id, body }) => ({
        url: `/sales/${id}`,
        method: "PUT",
        body,
      }),
      transformResponse: (r: { data: Sale }) => r.data,
      invalidatesTags: (_r, _e, arg) => [
        { type: "Sale", id: arg.id },
        { type: "Sale", id: "LIST" },
        { type: "Product", id: "LIST" },
        { type: "Stats", id: "ALL" },
      ],
    }),
    deleteSale: builder.mutation<void, string>({
      query: (id) => ({ url: `/sales/${id}`, method: "DELETE" }),
      invalidatesTags: (_r, _e, id) => [
        { type: "Sale", id },
        { type: "Sale", id: "LIST" },
        { type: "Product", id: "LIST" },
        { type: "Stats", id: "ALL" },
      ],
    }),
  }),
});

export const {
  useGetSalesQuery,
  useCreateSaleMutation,
  useUpdateSaleMutation,
  useDeleteSaleMutation,
} = salesApi;
