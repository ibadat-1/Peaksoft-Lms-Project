import React from "react";
import { styled } from "@mui/material";
import { CardStudent } from "../../components/UI/CardStudent";

export const StudentCardContent = () => {
  return (
    <StyledAll>
      <StyledRightContent>
        <StyledCard>
          <CardStudent />
          <CardStudent />
          <CardStudent />
          <CardStudent />
          <CardStudent />
          <CardStudent />
        </StyledCard>
      </StyledRightContent>
    </StyledAll>
  );
};
const StyledRightContent = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
}));
const StyledAll = styled("div")({
  width: "100%",
  height: "100vh",
  backgroundColor: "#EFF0F4",
  display: "flex",
});
const StyledCard = styled("div")({
  display: "flex",
  flexWrap: "wrap",
  gap: "20px",
});
