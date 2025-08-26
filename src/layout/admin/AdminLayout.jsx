import { Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { styled } from "@mui/material";
import { Header } from "../Header";
import { SideBar } from "../SideBar";
import { PATHS } from "../../utils/constants/paths";

export const AdminLayout = () => {
  const { role } = useSelector((state) => state.auth);
  const location = useLocation();

  const isCourseInnerPage = location.pathname.includes(
    PATHS.ADMIN.COURSES_INNER_PAGE
  );

  return (
    <div>
      <Header userName={"Администратор"} />
      <MainWrapper>
        <SideBar role={role} />
        <div className="main-wrapper">
          <Outlet />
        </div>
      </MainWrapper>
    </div>
  );
};

const MainWrapper = styled("main")({
  background: "#EFF0F4",
  minHeight: "95vh",
  paddingTop: "24px",
  "& .main-wrapper": {
    marginLeft: "280px",
  },
});
