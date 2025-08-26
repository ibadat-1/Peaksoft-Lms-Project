import React, { useState } from "react";
import { styled } from "@mui/material";
import { Radio } from "../../components/UI/Radio";
import { dataTestSecond } from "../../utils";

export const StudentTest = () => {
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const handleAnswerChange = (questionIndex, selectedAnswer) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionIndex]: selectedAnswer,
    }));
  };

  return (
    <StyledAll>
      <StyledContainerTitle>
        <StyledTitle>Data Engineer</StyledTitle>
        <StyledParaghraph>Мои курсы</StyledParaghraph>
        <StyledParaghraph>Data Engineer</StyledParaghraph>
        <StyledTest>Lesson 1</StyledTest>
      </StyledContainerTitle>
      <StyledContainer>Набрано балло 0 из 2</StyledContainer>
      <StyledContainerTest>
        {dataTestSecond.map((item, questionIndex) => (
          <div key={questionIndex}>
            <StyledQuestion>
              <p>
                {item.index}. {item.question}
              </p>
              <p>{item.point}</p>
            </StyledQuestion>

            {Object.keys(item)
              .filter((key) => key.includes("answer"))
              .map((answerKey) => (
                <StyledAnswer key={answerKey}>
                  <Radio
                    checked={selectedAnswers[questionIndex] === answerKey}
                    onChange={() =>
                      handleAnswerChange(questionIndex, answerKey)
                    }
                  />{" "}
                  {item[answerKey]}
                </StyledAnswer>
              ))}

            <hr />
          </div>
        ))}
      </StyledContainerTest>
    </StyledAll>
  );
};

const StyledTest = styled("p")({
  fontFamily: "Open Sans",
  fontWeight: "600",
  fontSize: "14px",
  color: "#1F6ED4",
});
const StyledAnswer = styled("h5")({
  fontFamily: "Open Sans",
  fontWeight: "400",
  fontSize: "16px",
  cursor: "pointer",
});
const StyledQuestion = styled("h4")({
  fontFamily: "Open Sans",
  fontWeight: "600",
  fontSize: "16px",
  display: "flex",
  justifyContent: "space-between",
});
const StyledTitle = styled("h2")({
  fontFamily: "Open Sans",
  fontWeight: "600",
  fontSize: "24px",
});
const StyledParaghraph = styled("p")({
  fontFamily: "Open Sans",
  fontWeight: "400",
  fontSize: "14px",
});
const StyledAll = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: "30px",
});
const StyledContainerTest = styled("div")({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  backgroundColor: "#FFFFFF",
  borderRadius: "10px",
  padding: "30px",
});
const StyledContainerTitle = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: "15px",
});
const StyledContainer = styled("div")({
  width: "1140px",
  height: "67px",
  borderRadius: "10px",
  backgroundColor: "#FFFFFF",
  display: "flex",
  alignItems: "center",
  padding: "30px",
});
