import { styled } from "@mui/material";
import React from "react";
import { Icons } from "../../assets";
import { useNavigate, useParams } from "react-router-dom";
export const CardStudent = () => {
  const { courseId } = useParams();

  const navigate = useNavigate();
  return (
    <StyledCard>
      <StyledTitle>session 1</StyledTitle>
      <StyledList>
        <StyledListItem>
          <StyledIcon>
            {" "}
            <Icons.VideoTutorial />
          </StyledIcon>
          <span
            onClick={() =>
              navigate(`/student/my-courses/${courseId}/test-video/1`)
            }
          >
            Видеоурок
          </span>
        </StyledListItem>
        <StyledListItem>
          <StyledIcon>
            {" "}
            <Icons.Presentation />
          </StyledIcon>
          <span>Презентация</span>
        </StyledListItem>{" "}
        <StyledListItem>
          {" "}
          <StyledIcon>
            {" "}
            <Icons.FileAdd />
          </StyledIcon>
          <span
            onClick={() =>
              navigate(`/student/my-courses/${courseId}/test-video/1`)
            }
          >
            Задание
          </span>
        </StyledListItem>{" "}
        <StyledListItem>
          {" "}
          <StyledIcon>
            {" "}
            <Icons.Link />
          </StyledIcon>
          <span
            onClick={() =>
              navigate(`/student/my-courses/${courseId}/inner-test/1`)
            }
          >
            Ссылка
          </span>
        </StyledListItem>{" "}
        <StyledListItem>
          {" "}
          <StyledIcon>
            {" "}
            <Icons.CartTest />
          </StyledIcon>
          <span
            onClick={() => navigate(`/student/my-courses/${courseId}/test/1`)}
          >
            Тест
          </span>
        </StyledListItem>
      </StyledList>
    </StyledCard>
  );
};
const StyledCard = styled("div")({
  width: "360px",
  height: "296px",
  border: "1px solid #D4D4D4",
  borderRadius: "10px",
  boxShadow: "0px 4px 8px rgba(46, 46, 46, 0.1)",
  background: "#FFFFFF",
  "&:hover": {
    transform: "scale(1.015)",
  },
});
const StyledTitle = styled("p")({
  fontSize: "20px",
  fontWeight: "500",
  borderBottom: "0.5px solid #BFC4CE",
  padding: "16px 20px",
});
const StyledList = styled("ul")({
  listStyle: "none",
  display: "flex",
  flexDirection: "column",
  gap: "5px",
  padding: "16px",
});
const StyledListItem = styled("li")({
  display: "flex",
  alignItems: "center",
  marginBottom: "8px",
  gap: "5px",
  cursor: "pointer",
});
const StyledIcon = styled("span")({
  marginRight: "8px",
  marginTop: "5px",
});
