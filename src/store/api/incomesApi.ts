import { baseApi } from "./baseApi";
import type { Income, IncomeBody } from "../../interfaces";

export const incomesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getIncomes: builder.query<Income[], void>({
      query: () => "/incomes?limit=100",
      transformResponse: (r: { data: Income[] }) => r.data,
      providesTags: (result) =>
        result
          ? [
              ...result.map((i) => ({ type: "Income" as const, id: i.id })),
              { type: "Income" as const, id: "LIST" },
            ]
          : [{ type: "Income" as const, id: "LIST" }],
    }),
    createIncome: builder.mutation<Income, IncomeBody>({
      query: (body) => ({ url: "/incomes", method: "POST", body }),
      transformResponse: (r: { data: Income }) => r.data,
      invalidatesTags: [
        { type: "Income", id: "LIST" },
        { type: "Product", id: "LIST" },
        { type: "Stats", id: "ALL" },
      ],
    }),
    updateIncome: builder.mutation<
      Income,
      { id: string; body: Partial<IncomeBody> }
    >({
      query: ({ id, body }) => ({
        url: `/incomes/${id}`,
        method: "PUT",
        body,
      }),
      transformResponse: (r: { data: Income }) => r.data,
      invalidatesTags: (_r, _e, arg) => [
        { type: "Income", id: arg.id },
        { type: "Income", id: "LIST" },
        { type: "Product", id: "LIST" },
        { type: "Stats", id: "ALL" },
      ],
    }),
    deleteIncome: builder.mutation<void, string>({
      query: (id) => ({ url: `/incomes/${id}`, method: "DELETE" }),
      invalidatesTags: (_r, _e, id) => [
        { type: "Income", id },
        { type: "Income", id: "LIST" },
        { type: "Product", id: "LIST" },
        { type: "Stats", id: "ALL" },
      ],
    }),
  }),
});

export const {
  useGetIncomesQuery,
  useCreateIncomeMutation,
  useUpdateIncomeMutation,
  useDeleteIncomeMutation,
} = incomesApi;
