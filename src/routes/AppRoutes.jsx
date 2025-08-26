import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { PATHS } from "../utils/constants/paths";
import { useSelector } from "react-redux";
import { AdminRoutes } from "./admin/AdminRoutes";
import { StudentsLayout } from "../layout/student/StudentsLayout";
import { StudentRoutes } from "./student/StudentRoutes";
import { PrivateRoute } from "./PrivateRouter";
import { SignIn } from "../pages/auth/SignIn";
import { AdminLayout } from "../layout/admin/AdminLayout";
import { InstructorLayout } from "../layout/instructor/InstructorLayout";
import { InstructotRoutes } from "./instructor/InstructorRoutes";

export const AppRoutes = () => {
  const { isAuthorized, role } = useSelector((state) => state.auth);

  const pathRole = {
    ADMIN: PATHS.ADMIN.ROOT,
    INSTRUCTOR: PATHS.INSTRUCTOR.ROOT,
    GUEST: PATHS.GUEST.ROOT,
    STUDENTS: PATHS.STUDENTS.ROOT,
    STUDENT: PATHS.STUDENTS.ROOT,
  };

  const router = createBrowserRouter([
    {
      path: PATHS.GUEST.ROOT,
      element: (
        <PrivateRoute
          Component={<SignIn />}
          isAuthorized={role === "GUEST"}
          fallBackPath={pathRole[role] || PATHS.GUEST.ROOT}
        />
      ),
    },
    {
      path: PATHS.INSTRUCTOR.ROOT,
      element: (
        <PrivateRoute
          Component={<InstructorLayout />}
          isAuthorized={isAuthorized && role === "INSTRUCTOR"}
          fallBackPath={pathRole[role] || PATHS.INSTRUCTOR.ROOT}
        />
      ),
      children: InstructotRoutes,
    },
    {
      path: PATHS.ADMIN.ROOT,
      element: (
        <PrivateRoute
          Component={<AdminLayout />}
          isAuthorized={isAuthorized && role === "ADMIN"}
          fallBackPath={pathRole[role] || PATHS.ADMIN.ROOT}
        />
      ),
      children: AdminRoutes,
    },
    {
      path: PATHS.STUDENTS.ROOT,
      element: (
        <PrivateRoute
          Component={<StudentsLayout />}
          isAuthorized={isAuthorized && role === "STUDENT"}
          fallBackPath={pathRole[role] || PATHS.STUDENTS.ROOT}
        />
      ),
      children: StudentRoutes,
    },
  ]);

  return <RouterProvider router={router} />;
};
