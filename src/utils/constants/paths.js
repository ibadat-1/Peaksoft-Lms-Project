export const PATHS = {
  GUEST: {
    ROOT: "/",
  },
  ADMIN: {
    ROOT: "/admin",
    GROUPS: "/admin/groups",
    GROUPS_INNER_PAGE: "/admin/groups/:groupId",
    COURSES: "/admin/my-courses",
    COURSES_INNER_PAGE: "/admin/my-courses/:courseId",
    TEACHERS: "/admin/teachers",
    STUDENTS: "/admin/students",
  },
  INSTRUCTOR: {
    ROOT: "/instructor",
    MY_COURSES: "/instructor/my-courses",
  },
  STUDENTS: {
    ROOT: "/student",
    MY_COURSES: "/student/my-courses/*",
    MY_COURSES_INNER_PAGE: "/student/my-courses/:courseId/*",
    MY_COURSES_TEST: "/student/my-courses/:courseId/test/:testId",
    MY_COURSES_RESULT_TEST:
      "/student/my-courses/:courseId/test-student/:testId",
    MY_COURSES_INNER_TEST: "/student/my-courses/:courseId/inner-test/:innerId",
    MY_COURSES_VIDEO: "/student/my-courses/:courseId/test-video/:videoId",
  },
};
