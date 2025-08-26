import React from "react";
import { dataStudent } from "../../utils";
import { styled } from "@mui/material";
import { Card } from "../../components/UI/Card";
import { useNavigate } from "react-router-dom";

const DataEngineer = () => {
  const navigate = useNavigate();

  return (
    <StyledCard>
      {dataStudent.map((item) => (
        <Card
          key={item.id}
          onNavigate={() => navigate(`/student/my-courses/${item.id}`)}
          image={item.image}
          title={item.title}
          date={item.date}
          description={item.description}
        />
      ))}
    </StyledCard>
  );
};

export default DataEngineer;
const StyledCard = styled("div")({
  display: "flex",
  flexWrap: "wrap",
  gap: "40.5px",
});
