import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./api/auth.service";
import { authSlice } from "./slices/authSlices";
import { groupApi } from "./api/group.service";
import { coursesApi } from "./api/courses.admin.service";
import { instructorApi } from "./api/instructor.service";
import { studentApi } from "./api/student.service";
import { testApi } from "./api/test.service";
import { courseApi } from "./api/course.service";
import { testSlice } from "./slices/testSlice";

export const store = configureStore({
  reducer: {
    [authSlice.name]: authSlice.reducer,
    [testSlice.name]: testSlice.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [groupApi.reducerPath]: groupApi.reducer,
    [coursesApi.reducerPath]: coursesApi.reducer,
    [instructorApi.reducerPath]: instructorApi.reducer,
    [studentApi.reducerPath]: studentApi.reducer,
    [testApi.reducerPath]: testApi.reducer,
    [courseApi.reducerPath]: courseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      groupApi.middleware,
      coursesApi.middleware,
      instructorApi.middleware,
      studentApi.middleware,
      testApi.middleware,
      courseApi.middleware
    ),
});
