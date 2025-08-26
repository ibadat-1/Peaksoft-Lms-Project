import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../api/api-base-query";

export const courseApi = createApi({
  reducerPath: "courseApi",
  baseQuery: baseQuery,
  tagTypes: ["course", "video"],
  endpoints: (builder) => ({
    getAllCourses: builder.query({
      query: (id) => `/api/instructors/getById/${id}`,
      providesTags: ["course", "video"],
    }),
    getAllStudentsByCourse: builder.query({
      query: (id) => `/api/students/${id}?currentPage=1&pageSize=40`,
      providesTags: ["course"],
    }),
    // getAllStudentsByCourse: builder.query({
    //   query: (id) => `/api/courses/getStudents/${id}`,
    //   providesTags: ["course"],
    // }),
    deleteStudentByCouse: builder.mutation({
      query: (id) => ({
        method: "DELETE",
        url: `/api/students/${id}`,
      }),
      invalidatesTags: ["course"],
    }),
    getLessonByCouse: builder.query({
      query: (id) => `/api/lessons/${id}`,
      providesTags: ["course"],
    }),
    addGroupToCouses: builder.mutation({
      query: ({ groupId, courseId }) => ({
        method: "POST",
        url: `/api/courses/${groupId}/${courseId}`,
      }),
      invalidatesTags: ["course"],
    }),

    addLesson: builder.mutation({
      query: ({ courseId, lessonName }) => ({
        method: "POST",
        url: `/api/lessons/${courseId}`,
        body: lessonName,
      }),
      invalidatesTags: ["course"],
    }),

    updateLesson: builder.mutation({
      query: ({ courseId, lessonName }) => ({
        url: `/api/lessons/${courseId}`,
        method: "PUT",
        body: lessonName,
      }),
      invalidatesTags: ["course"],
    }),

    deleteLesson: builder.mutation({
      query: ({ id }) => ({
        url: `/api/lessons/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["course"],
    }),

    addLinkToCourse: builder.mutation({
      query: ({ lessonId, data }) => ({
        method: "POST",
        url: `/api/links/${lessonId}`,
        body: data,
      }),
      invalidatesTags: ["course"],
    }),
    deleteGroupToCourse: builder.mutation({
      query: ({ groupId, courseId }) => ({
        method: "DELETE",
        url: `/api/courses/${groupId}/${courseId}`,
      }),
      invalidatesTags: ["course"],
    }),
    getGroupByCourse: builder.query({
      query: (id) => `/api/courses/${id}`,
      providesTags: ["course"],
    }),
    getAllGroup: builder.query({
      query: (id) => `/api/groups`,
      providesTags: ["course"],
    }),
    getVideoLesson: builder.query({
      query: (id) => `/api/videos/${id}/lesson`,
      providesTags: ["course"],
    }),
    getPresentationLesson: builder.query({
      query: (id) => `api/presentations/getAll/${id}`,
      providesTags: ["course"],
    }),

    addTest: builder.mutation({
      query: ({ lessonId, data }) => ({
        method: "POST",
        url: `/api/tests?lessonId=${lessonId}`,
        body: data,
      }),
    }),
    postVideoLesson: builder.mutation({
      query: ({ lessonId, data }) => ({
        method: "POST",
        url: `/api/videos/${lessonId}`,
        body: data,
      }),
      invalidatesTags: ["course"],
    }),
    postPresentationLesson: builder.mutation({
      query: ({ lessonId, data }) => ({
        method: "POST",
        url: `/api/presentations/${lessonId}`,
        body: data,
      }),
      invalidatesTags: ["course"],
    }),
  }),
});

export const {
  useGetAllCoursesQuery,
  useGetAllStudentsByCourseQuery,
  useDeleteStudentByCouseMutation,
  useGetLessonByCouseQuery,
  useAddGroupToCousesMutation,
  useAddLessonMutation,
  useUpdateLessonMutation,
  useDeleteLessonMutation,
  useAddLinkToCourseMutation,
  useDeleteGroupToCourseMutation,
  useGetGroupByCourseQuery,
  useGetVideoLessonQuery,
  useGetPresentationLessonQuery,
  useAddTestMutation,
  usePostVideoLessonMutation,
  usePostPresentationLessonMutation,
  useGetAllGroupQuery,
} = courseApi;
