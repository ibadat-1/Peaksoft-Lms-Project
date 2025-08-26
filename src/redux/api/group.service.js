import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../api/api-base-query";

export const groupApi = createApi({
  reducerPath: "groupApi",
  baseQuery: baseQuery,
  tagTypes: ["group"],
  endpoints: (builder) => ({
    postGroup: builder.mutation({
      query: (data) => ({
        url: "/api/groups",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["group"],
    }),
    updateGroup: builder.mutation({
      query: ({ id, data }) => ({
        method: "PUT",
        url: `/api/groups/${id}`,
        body: data,
      }),
      invalidatesTags: ["group"],
    }),

    deleteGroup: builder.mutation({
      query: (id) => ({
        method: "DELETE",
        url: `/api/groups/${id}`,
      }),
      invalidatesTags: ["group"],
    }),

    getGroup: builder.query({
      query: () => "/api/groups",
      providesTags: ["group"],
    }),
    getGroupById: builder.query({
      query: (id) => `/api/groups/getStudents/${id}`,
    }),
  }),
});

export const {
  useGetGroupQuery,
  usePostGroupMutation,
  useUpdateGroupMutation,
  useDeleteGroupMutation,
  useGetGroupByIdQuery,
} = groupApi;
