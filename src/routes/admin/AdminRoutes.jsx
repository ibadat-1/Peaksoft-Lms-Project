import { TeachersPage } from "../../pages/admin/TeachersPage";
import { PATHS } from "../../utils/constants/paths";
import { Navigate } from "react-router-dom";
import GroupsPage from "../../pages/admin/GroupsPage";
import { GroupsInnerPage } from "../../pages/admin/GroupsInnerPage";
import StudentsPage from "../../pages/admin/StudentsPage";
import { CoursePage } from "../../pages/admin/CoursePage";
import { CourseInnerPage } from "../../pages/admin/CourseInnerPage";

export const AdminRoutes = [
  {
    index: true,
    element: <Navigate to={"groups"} replace />,
  },
  {
    path: PATHS.ADMIN.GROUPS,
    element: <GroupsPage />,
  },
  {
    path: PATHS.ADMIN.GROUPS_INNER_PAGE,
    element: <GroupsInnerPage />,
  },
  {
    path: PATHS.ADMIN.COURSES,
    element: <CoursePage />,
  },
  {
    path: PATHS.ADMIN.COURSES_INNER_PAGE,
    element: <CourseInnerPage />,
  },

  {
    path: PATHS.ADMIN.TEACHERS,
    element: <TeachersPage />,
  },
  {
    path: PATHS.ADMIN.STUDENTS,
    element: <StudentsPage />,
  },
];
