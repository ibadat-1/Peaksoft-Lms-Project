import { Navigate } from "react-router-dom";
import DataEngineer from "../../pages/student/DataEngineer";
import { StudentCardContent } from "../../pages/student/StudentCardContent";
import { Test } from "../../pages/student/Test";
import { StudentTest } from "../../pages/student/StudentTest";
import { InnerTest } from "../../pages/student/InnerTest";
import TestVideo from "../../pages/student/TestVideo";
import { PATHS } from "../../utils/constants/paths";

export const StudentRoutes = [
  {
    index: true,
    element: <Navigate to={"my-courses"} replace />,
  },
  {
    path: PATHS.STUDENTS.MY_COURSES,
    element: <DataEngineer />,
  },
  {
    path: PATHS.STUDENTS.MY_COURSES_INNER_PAGE,
    element: <StudentCardContent />,
  },
  {
    path: PATHS.STUDENTS.MY_COURSES_TEST,
    element: <Test />,
  },
  {
    path: PATHS.STUDENTS.MY_COURSES_RESULT_TEST,
    element: <StudentTest />,
  },
  {
    path: PATHS.STUDENTS.MY_COURSES_INNER_TEST,
    element: <InnerTest />,
  },
  {
    path: PATHS.STUDENTS.MY_COURSES_VIDEO,
    element: <TestVideo />,
  },
];
