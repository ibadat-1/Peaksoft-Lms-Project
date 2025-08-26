import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../api/api-base-query";

export const studentApi = createApi({
  reducerPath: "studentApi",
  baseQuery: baseQuery,
  tagTypes: ["student"],
  endpoints: (builder) => ({
    addStudent: builder.mutation({
      query: ({ id, data }) => ({
        url: `/api/students/${id}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["student"],
    }),

    getAllStudents: builder.query({
      query: ({ page, size }) =>
        `api/students/getAllStudent?currentPage=${page}&pageSize=${size}`,
      providesTags: ["student"],
    }),
    getCoursesAllStudents: builder.query({
      query: (id) => `/api/courses/getStudents/${id}`,
    }),

    updateStudent: builder.mutation({
      query: ({ id, data }) => ({
        url: `/api/students/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["student"],
    }),
    deleteStudent: builder.mutation({
      query: (id) => ({
        url: `/api/students/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["student"],
    }),
  }),
});

export const {
  useGetAllStudentsQuery,
  useAddStudentMutation,
  useGetCoursesAllStudentsQuery,
  useDeleteStudentMutation,
  useUpdateStudentMutation,
} = studentApi;
