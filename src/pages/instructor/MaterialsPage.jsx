import React, { useState } from "react";
import { Box, styled } from "@mui/material";
import { Icons } from "../../assets";
import Materials from "../../components/admin/Materials";
import {
  useAddLinkToCourseMutation,
  useDeleteLessonMutation,
  useGetLessonByCouseQuery,
} from "../../redux/api/course.service";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../../components/UI/Button";
import { AddLessonModal } from "./Modal/AddLesson";
import toast from "react-hot-toast";
import { ConfirmModal } from "../../components/UI/ConfirmModal";
import VideoLesson from "../../components/admin/LessonModals/VideoLesson";
import Presentation from "../../components/admin/LessonModals/Presentation";
import Link from "../../components/admin/LessonModals/Link";
Box;

const MaterialsPage = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [modalType, setModalType] = useState(null);
  const [isOpenLesson, setIsOpenLesson] = useState(null);
  const [openVideo, setOpenVideo] = useState(null);
  const [openPresentation, setOpenPresentation] = useState(null);
  const [openLink, setOpenLink] = useState(null);
  const navigate = useNavigate();

  const { id: courseId } = useParams();
  const { data: lessons = [], isLoading } = useGetLessonByCouseQuery(courseId);
  const [deleteLesson] = useDeleteLessonMutation();
  const [addLinkToCourse] = useAddLinkToCourseMutation();

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  const handleOpenAddModal = () => {
    setSelectedLesson(null);
    setModalType("add");
    setModalOpen(true);
  };

  const handleOpenEditModal = (lesson) => {
    setSelectedLesson(lesson);
    setModalType("edit");
    setModalOpen(true);
  };

  const handleOpenMaterialModal = (lesson, materialType) => {
    setSelectedLesson({ ...lesson, materialType });
    setModalType(lesson[materialType] ? "edit" : "add");
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedLesson(null);
    setModalType(null);
  };

  const handleDeleteLesson = async () => {
    if (isOpenLesson) {
      try {
        await deleteLesson({ id: isOpenLesson });
        setIsOpenLesson(null);
      } catch (error) {
        toast.error("Ошибка при удалении урока:", error);
      }
    }
  };

  if (isLoading) {
    return <div>Загрузка...</div>;
  }

  const handleAddItem = (data) => {
    addLinkToCourse(data);
  };
  console.log(lessons);

  return (
    <Container>
      <ActionContainer>
        <ButtonBox>
          <Button variant="cancellation" onClick={handleOpenAddModal}>
            <Icons.Add />{" "}
            <span style={{ marginLeft: "8px" }}>Добавить урок</span>
          </Button>
        </ButtonBox>
      </ActionContainer>

      {lessons.length > 0 ? (
        lessons.map((lesson) => (
          <StyledCard key={lesson.lessonId}>
            <StyledWrapperHeader>
              <StyledTitle>
                <StyledIcon onClick={() => handleOpenEditModal(lesson)}>
                  <Icons.Change />
                </StyledIcon>
                <span onClick={() => handleOpenEditModal(lesson)}>
                  {lesson.lessonName}
                </span>
              </StyledTitle>
              <StyledWrapperMaterials>
                <Materials lessonId={lesson.lessonId} />
                <DeleteButton onClick={() => setIsOpenLesson(lesson.lessonId)}>
                  <Icons.RedDelete />
                </DeleteButton>
              </StyledWrapperMaterials>
            </StyledWrapperHeader>
            <StyledList>
              <MaterialItem
                icon={<Icons.VideoTutorial />}
                title="Видео урок"
                exists={lesson.videoLesson}
                onClick={() => {
                  if (lesson.videoLesson) {
                    navigate(
                      `/instructor/my-course/${courseId}/video/${lesson.lessonId}`
                    );
                  } else {
                    setOpenVideo(lesson.lessonId);
                  }
                }}
                onEdit={() => handleOpenMaterialModal(lesson, "videoLesson")}
                onDelete={() => handleDeleteLesson(lesson.lessonId)}
                isHovered={hoveredIndex === "video-" + lesson.lessonId}
                onMouseEnter={() =>
                  handleMouseEnter("video-" + lesson.lessonId)
                }
                onMouseLeave={handleMouseLeave}
              />

              <MaterialItem
                icon={<Icons.Presentation />}
                title="Презентация"
                exists={lesson.presentation}
                onClick={() => {
                  if (lesson.presentation) {
                    navigate(
                      `/instructor/my-course/${courseId}/presentation/${lesson.lessonId}`
                    );
                  } else {
                    setOpenPresentation(lesson.lessonId);
                  }
                }}
                onEdit={() => handleOpenMaterialModal(lesson, "presentation")}
                onDelete={() => handleDeleteLesson(lesson.lessonId)}
                isHovered={hoveredIndex === "pres-" + lesson.lessonId}
                onMouseEnter={() => handleMouseEnter("pres-" + lesson.lessonId)}
                onMouseLeave={handleMouseLeave}
              />

              <MaterialItem
                icon={<Icons.FileAdd />}
                title="Задание"
                exists={lesson.task}
                onClick={() => navigate("/instructor/tasks")}
                onEdit={() => handleOpenMaterialModal(lesson, "task")}
                onDelete={() => handleDeleteLesson(lesson.lessonId)}
                isHovered={hoveredIndex === "task-" + lesson.lessonId}
                onMouseEnter={() => handleMouseEnter("task-" + lesson.lessonId)}
                onMouseLeave={handleMouseLeave}
              />

              <MaterialItem
                icon={<Icons.Link />}
                title="Ссылка"
                exists={lesson.link}
                onClick={() => {
                  if (lesson.link) {
                    return;
                  } else {
                    setOpenLink(lesson.lessonId);
                  }
                }}
                onEdit={() => handleOpenMaterialModal(lesson, "link")}
                onDelete={() => handleDeleteLesson(lesson.lessonId)}
                isHovered={hoveredIndex === "link-" + lesson.lessonId}
                onMouseEnter={() => handleMouseEnter("link-" + lesson.lessonId)}
                onMouseLeave={handleMouseLeave}
              />

              <MaterialItem
                icon={<Icons.CartTest />}
                title="Тест"
                exists={lesson.test}
                onClick={() => navigate(`/instructor/tests/${lesson.lessonId}`)}
                onEdit={() => handleOpenMaterialModal(lesson, "test")}
                onDelete={() => handleDeleteLesson(lesson.lessonId)}
                isHovered={hoveredIndex === "test-" + lesson.lessonId}
                onMouseEnter={() => handleMouseEnter("test-" + lesson.lessonId)}
                onMouseLeave={handleMouseLeave}
              />
            </StyledList>
          </StyledCard>
        ))
      ) : (
        <StyledEmptyMessage>Нет уроков для этого курса</StyledEmptyMessage>
      )}

      <AddLessonModal
        open={modalOpen}
        onClose={handleCloseModal}
        lessonData={selectedLesson}
        courseId={courseId}
        modalType={modalType}
      />

      {Boolean(openVideo) && <VideoLesson lessonId={openVideo} />}

      {Boolean(openPresentation) && (
        <Presentation
          lessonId={openPresentation}
          onClose={() => setOpenPresentation(null)}
        />
      )}

      <Link
        lessonId={openLink}
        open={Boolean(openLink)}
        onSave={handleAddItem}
        onClose={() => setOpenLink(null)}
      />

      <ConfirmModal
        open={Boolean(isOpenLesson)}
        onClose={() => setIsOpenLesson(null)}
        onDelete={handleDeleteLesson}
      />
    </Container>
  );
};

const MaterialItem = ({
  icon,
  title,
  exists,
  onClick,
  onEdit,
  onDelete,
  isHovered,
  onMouseEnter,
  onMouseLeave,
}) => (
  <StyledListItem
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    status={exists ? "exists" : "add"}
  >
    <ItemContent onClick={onClick}>
      <StyledIcon>{icon}</StyledIcon>
      <span>{title}</span>
      {!exists && <AddIndicator>+</AddIndicator>}
    </ItemContent>

    {exists && isHovered && (
      <StyledActions>
        <EditButton
          onClick={(e) => {
            e.stopPropagation();
            onEdit();
          }}
        >
          <Icons.Change />
          Редактировать
        </EditButton>
        <DeleteButton
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
        >
          <Icons.RedDelete />
          <span style={{ marginLeft: "4px" }}>Удалить</span>
        </DeleteButton>
      </StyledActions>
    )}
  </StyledListItem>
);

export default MaterialsPage;

const Container = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "flex-start",
  gap: "20px",
  maxWidth: "1100px",
  marginLeft: theme.spacing(1),
}));
const Container1 = styled("div")({
  width: "100%",
});

const ActionContainer = styled("div")({
  display: "flex",
  justifyContent: "end",
  width: "100%",
  marginBottom: "20px",
});

const StyledWrapperHeader = styled("div")({
  display: "flex",
  borderBottom: "0.5px solid #BFC4CE",
  justifyContent: "space-between",
  margin: "17px",
});

const StyledWrapperMaterials = styled("div")({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
});

const StyledCard = styled("div")({
  width: "calc(50% - 10px)",
  maxWidth: "620px",
  minWidth: "430px",

  width: "520px",
  height: "auto",
  border: "1px solid #D4D4D4",
  borderRadius: "10px",
  boxShadow: "0px 4px 8px rgba(46, 46, 46, 0.1)",
  background: "#FFFFFF",
  marginBottom: "20px",
  transition: "transform 0.2s ease",
  "&:hover": {
    transform: "scale(1.015)",
  },
});

const StyledTitle = styled("div")({
  fontSize: "20px",
  fontWeight: "500",
  padding: "16px 20px",
  display: "flex",
  alignItems: "center",
  gap: "10px",
});

const StyledList = styled("ul")({
  listStyle: "none",
  display: "flex",
  flexDirection: "column",
  gap: "5px",
  padding: "16px",
  minHeight: "50px",
});

const StyledListItem = styled("li")(({ status }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "8px",
  borderRadius: "5px",
  cursor: "pointer",
  transition: "background 0.3s ease",
  opacity: status === "exists" ? 1 : 0.7,
  "&:hover": {
    background: "#f0f0f0",
    opacity: 1,
  },
}));

const ItemContent = styled("div")({
  display: "flex",
  alignItems: "center",
});

const AddIndicator = styled("span")({
  marginLeft: "8px",
  color: "#007BFF",
  fontWeight: "bold",
  fontSize: "18px",
});

const StyledIcon = styled("span")({
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  marginRight: "10px",
});

const StyledActions = styled("div")({
  display: "flex",
  gap: "8px",
});

const EditButton = styled("button")({
  background: "transparent",
  border: "none",
  cursor: "pointer",
  padding: "5px",
  color: "#007BFF",
  display: "flex",
  alignItems: "center",
  gap: "5px",
  "&:hover": {
    color: "#0056b3",
  },
});

const DeleteButton = styled("button")({
  background: "transparent",
  border: "none",
  cursor: "pointer",
  padding: "5px",
  display: "flex",
  alignItems: "center",
  color: "#FF3B30",
  display: "flex",
  alignItems: "center",
  "&:hover": {
    color: "#C70000",
  },
});

const StyledEmptyMessage = styled("div")({
  padding: "16px",
  color: "#777",
  textAlign: "center",
  fontStyle: "italic",
});

const ButtonBox = styled(Box)(({ theme }) => ({
  width: "210px",
  marginRight: theme.spacing(1.2),
}));
