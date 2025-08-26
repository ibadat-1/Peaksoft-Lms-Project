import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../../api/api-base-query";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: baseQuery,
  endpoints: (builder) => ({
    signIn: builder.mutation({
      query: (data) => ({
        url: "/auth/signIn",
        method: "POST",
        body: data,
      }),
    }),
    sendEmail: builder.mutation({
      query: ({ emailAddress, link }) => {
        console.log(emailAddress);

        return {
          url: `/auth/sendEmail?emailAddress=${encodeURIComponent(emailAddress)}&link=${encodeURIComponent(link)}`,
          method: "POST",
        };
      },
    }),
  }),
});

export const { useSignInMutation, useSendEmailMutation } = authApi;
