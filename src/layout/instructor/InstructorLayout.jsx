import { Outlet, useLocation } from "react-router-dom";
import { SideBar } from "../SideBar";
import { styled } from "@mui/material";
import { Header } from "../Header";

export const InstructorLayout = () => {
  const location = useLocation();

  return (
    <StyledContainerAll>
      <Header
        secondTabs={
          location.search.includes("teacher") ||
          location.search.includes("student")
            ? ["Материалы", "Студенты"]
            : []
        }
      />
      <SideBar role="INSTRUCTOR" />
      <StyledContainer>
        <Outlet />
      </StyledContainer>
    </StyledContainerAll>
  );
};
const StyledContainer = styled("div")({
  display: "flex",
  gap: "30px",
  justifyContent: "center",
  flexDirection: "column",
  padding: "20px",
  backgroundColor: "#EFF0F4",
  padding: "20px",
});

const StyledContainerAll = styled("main")({
  backgroundColor: "#EFF0F4",
  marginLeft: "250px",
  minHeight: "100vh",
});
