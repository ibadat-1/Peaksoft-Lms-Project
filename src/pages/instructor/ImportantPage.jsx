import React from "react";

import { styled, Button } from "@mui/material";

import { Card } from "../../components/UI/Card";
import { useNavigate } from "react-router-dom";
import {
  useAddGroupToCousesMutation,
  useDeleteGroupToCourseMutation,
  useGetAllCoursesQuery,
} from "../../redux/api/course.service";
import { useSelector } from "react-redux";

import PersonAddIcon from "@mui/icons-material/PersonAdd";
import DeleteIcon from "@mui/icons-material/Delete";

export const ImportantPage = () => {
  const { id } = useSelector((store) => store.auth);
  const { data = [] } = useGetAllCoursesQuery(id);
  const [addGroupToCouses] = useAddGroupToCousesMutation();
  const [deleteGroupToCourse] = useDeleteGroupToCourseMutation();
  const navigate = useNavigate();

  const handleMeatBallsClick = (action, item) => {
    console.log(item);

    if (action === "addgroup") {
      addGroupToCouses({ groupId: item.groupId, courseId: item.id });
    } else if (action === "deletegroup") {
      deleteGroupToCourse({ groupId: item.groupId, courseId: item.id });
    }
  };

  return (
    <>
      <StyledCard>
        {data.map((item) => (
          <Card
            onNavigate={() =>
              navigate(`/instructor/my-course/${item.id}?role=teacher`)
            }
            key={item.id}
            id={item.id}
            image={item.image}
            title={item.courseName}
            date={item.dateOfGraduation}
            description={item.description}
            onMeatBallsClick={(action) => handleMeatBallsClick(action, item)}
            meatballs={[
              {
                id: "1",
                value: "addgroup",
                label: "Добавить группу на курс",
                icon: <PersonAddIcon />,
                style: addButtonStyle,
              },
              {
                id: "2",
                value: "deletegroup",
                label: "Удалить группу JS_5поток с курса",
                icon: <DeleteIcon />,
                style: deleteButtonStyle,
              },
            ]}
          />
        ))}
      </StyledCard>
    </>
  );
};

const StyledCard = styled("div")({
  display: "flex",
  flexWrap: "wrap",
  gap: "40.5px",
});

const addButtonStyle = {
  backgroundColor: "#0F62FE",
  color: "#fff",
  borderRadius: "12px",
  padding: "12px 16px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  width: "100%",
  justifyContent: "flex-start",
  textTransform: "none",
};

const deleteButtonStyle = {
  backgroundColor: "#F4F4F4",
  color: "#000",
  borderRadius: "12px",
  padding: "12px 16px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  width: "100%",
  justifyContent: "flex-start",
  textTransform: "none",
};

const MeatBallButton = ({ option, onClick }) => (
  <Button onClick={() => onClick(option.value)} sx={option.style}>
    {option.icon} {option.label}
  </Button>
);
