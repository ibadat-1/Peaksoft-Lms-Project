import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../api/api-base-query";

export const coursesApi = createApi({
  reducerPath: "coursesApi",
  baseQuery: baseQuery,
  tagTypes: ["courses"],
  endpoints: (builder) => ({
    postCourses: builder.mutation({
      query: (data) => ({
        url: "/api/courses",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["courses"],
    }),

    deleteCourses: builder.mutation({
      query: (id) => ({
        method: "DELETE",
        url: `/api/courses/${id}`,
      }),
      invalidatesTags: ["courses"],
    }),
    updateCourses: builder.mutation({
      query: ({ id, data }) => ({
        method: "PUT",
        url: `/api/courses/${id}`,
        body: data,
      }),
      invalidatesTags: ["courses"],
    }),

    getCourses: builder.query({
      query: () => "/api/courses",
      providesTags: ["courses"],
    }),
    assignTeacher: builder.mutation({
      query: ({ courseId, instructorsId }) => ({
        method: "POST",
        url: `/api/courses/assign/${courseId}`,
        body: { instructorsId: instructorsId },
      }),
    }),
    getAllInstructorFromCourses: builder.query({
      query: (id) => `/api/courses/getInstructors/${id}`,
      providesTags: ["courses"],
    }),
    deleteInstructorFormCourse: builder.mutation({
      query: ({ courseId, instructorId }) => ({
        method: "DELETE",
        url: `/api/courses/instructor/${courseId}/${instructorId}`,
      }),
      invalidatesTags: ["courses"],
    }),
  }),
});

export const {
  useGetCoursesQuery,
  usePostCoursesMutation,
  useDeleteCoursesMutation,
  useUpdateCoursesMutation,
  useAssignTeacherMutation,
  useGetAllInstructorFromCoursesQuery,
  useDeleteInstructorFormCourseMutation,
} = coursesApi;
