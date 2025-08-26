import { createApi } from "@reduxjs/toolkit/query";
import { baseQuery } from "../../api/api-base-query";

export const testApi = createApi({
  reducerPath: "testApi",
  baseQuery: baseQuery,
  endpoints: (builder) => ({
    getTest: builder.query({
      query: () => "api/test",
    }),
    postTest: builder.mutation({
      query: (data) => ({
        method: "POST",
        url: "/api/test-send",
        body: data,
      }),
    }),
  }),
});

export const { useGetTestQuery, usePostTestMutation } = testApi;
