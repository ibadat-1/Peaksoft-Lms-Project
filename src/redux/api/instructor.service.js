import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../api/api-base-query";

export const instructorApi = createApi({
  reducerPath: "instructorApi",
  baseQuery: baseQuery,
  tagTypes: ["instructor"],
  endpoints: (builder) => ({
    addInstructor: builder.mutation({
      query: (data) => ({
        url: "/api/instructors",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["instructor"],
    }),

    getAllInstructor: builder.query({
      query: () => "/api/instructors",
      providesTags: ["instructor"],
    }),

    updateInstructor: builder.mutation({
      query: ({ id, data }) => ({
        url: `/api/instructors/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["instructor"],
    }),
    deleteInstructor: builder.mutation({
      query: (id) => ({
        url: `/api/instructors/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["instructor"],
    }),
  }),
});

export const {
  useGetAllInstructorQuery,
  useAddInstructorMutation,
  useDeleteInstructorMutation,
  useUpdateInstructorMutation,
} = instructorApi;
