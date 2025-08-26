import { styled } from "@mui/material";
import React from "react";

const TestVideo = () => {
  return (
    <StyledContainerAll>
      <StyledVideo href="https://rutube.ru/video/40d0fa2da2244f19b852e5452d4e299b/">
        video
      </StyledVideo>
      <StyledTitle>
        Человек-паук: Нет пути домой (2021) смотреть онлайн
      </StyledTitle>
      <StyledDescription>
        Жизнь и репутация Питера Паркера оказываются под угрозой, поскольку
        Мистерио раскрыл всему миру тайну личности Человека-паука. Пытаясь
        исправить ситуацию, Питер обращается за помощью к Стивену Стрэнджу, но
        вскоре всё становится намного опаснее.
      </StyledDescription>
    </StyledContainerAll>
  );
};

export default TestVideo;
const StyledVideo = styled("a")({
  textDecoration: "none",
  width: "792px",
  height: "464px",
  borderRadius: "10px",
});
const StyledContainerAll = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  backgroundColor: "#FFFFFF",
  borderRadius: "10px",
  padding: "30px",
  width: "1110px",
  height: "675px",
});
const StyledTitle = styled("p")({
  fontFamily: "Open Sans",
  fontWeight: "400",
  fontSize: "20px",
});
const StyledDescription = styled("p")({
  fontFamily: "Open Sans",
  fontWeight: "400",
  fontSize: "15px",
  width: "792px",
  height: "72px",
});
