import { Navigate } from "react-router-dom";
import { ImportantPage } from "../../pages/instructor/ImportantPage";
import { WrapperPage } from "../../pages/instructor/WrapperPage";
import VideoStreamingPresentation from "../../pages/instructor/VideoStreamingPresentation";
import DataEngineerDashboard from "../../pages/instructor/DataEngineerDashboard";
import TestCreate from "../../components/admin/TestCreate";

export const InstructotRoutes = [
  {
    index: true,
    element: <Navigate replace to={"/instructor/my-course"} />,
  },
  {
    path: "/instructor/my-course",
    element: <ImportantPage />,
  },
  {
    path: "/instructor/my-course/:id",
    element: <WrapperPage />,
  },
  {
    path: "/instructor/my-course/:id/:page/:lessonId",
    element: <VideoStreamingPresentation />,
  },
  {
    path: "/instructor/tasks",
    element: <DataEngineerDashboard />,
  },
  {
    path: "/instructor/tests/:lessonId",
    element: <TestCreate />,
  },
];
