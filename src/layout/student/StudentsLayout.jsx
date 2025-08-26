import { Outlet } from "react-router-dom";
import { HeaderStudent } from "../../components/UI/HeaderStudent";
import { SideBar } from "../SideBar";
import { styled } from "@mui/material";

export const StudentsLayout = () => {
  return (
    <StyledContainerAll>
      <SideBar role="STUDENT" />
      <HeaderStudent />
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
  alignItems: "center",
  flexDirection: "column",
  padding: "20px",
});
const StyledContainerAll = styled("main")({
  backgroundColor: "#EFF0F4",
  minHeight: "100vh",
  marginLeft: "275px",
});
