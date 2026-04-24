import { baseApi } from "./baseApi";
import type { IProductUnit, UnitBody } from "../../interfaces";

export const unitsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUnits: builder.query<IProductUnit[], void>({
      query: () => "/units",
      transformResponse: (r: { data: IProductUnit[] }) => r.data,
      providesTags: (result) =>
        result
          ? [
              ...result.map((u) => ({ type: "Unit" as const, id: u.id })),
              { type: "Unit" as const, id: "LIST" },
            ]
          : [{ type: "Unit" as const, id: "LIST" }],
    }),
    createUnit: builder.mutation<IProductUnit, UnitBody>({
      query: (body) => ({ url: "/units", method: "POST", body }),
      transformResponse: (r: { data: IProductUnit }) => r.data,
      invalidatesTags: [{ type: "Unit", id: "LIST" }],
    }),
    updateUnit: builder.mutation<
      IProductUnit,
      { id: string; body: UnitBody }
    >({
      query: ({ id, body }) => ({
        url: `/units/${id}`,
        method: "PUT",
        body,
      }),
      transformResponse: (r: { data: IProductUnit }) => r.data,
      invalidatesTags: (_r, _e, arg) => [
        { type: "Unit", id: arg.id },
        { type: "Unit", id: "LIST" },
      ],
    }),
    deleteUnit: builder.mutation<void, string>({
      query: (id) => ({ url: `/units/${id}`, method: "DELETE" }),
      invalidatesTags: (_r, _e, id) => [
        { type: "Unit", id },
        { type: "Unit", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetUnitsQuery,
  useCreateUnitMutation,
  useUpdateUnitMutation,
  useDeleteUnitMutation,
} = unitsApi;
