import { useEffect, useState } from "react";
import { Box, styled } from "@mui/material";
import { Button } from "../../components/UI/Button";
import { SideBar } from "../../layout/SideBar";
import { Card } from "../../components/UI/Card";
import { ModalCourse } from "../../components/admin/ModalCourse";
import { useNavigate } from "react-router-dom";
import { PATHS } from "../../utils/constants/paths";
import {
  useAssignTeacherMutation,
  useDeleteCoursesMutation,
  useGetCoursesQuery,
  usePostCoursesMutation,
  useUpdateCoursesMutation,
} from "../../redux/api/courses.admin.service";
import { Modal } from "../../components/UI/Modal";
import { Container } from "./GroupsPage";
import { ModalAssignTeacher } from "../../components/admin/ModalAssignTeacher";
import { usePosts3File } from "../../hooks/usePosts3File";
import toast from "react-hot-toast";

export const CoursePage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAssignTeacherModalOpen, setIsAssignTeacherModalOpen] =
    useState(false);
  const [courseData, setCourseData] = useState(null);
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [update, setUpdate] = useState(false);
  const [deleted, setDeleted] = useState(null);

  const navigate = useNavigate();
  const { data = [] } = useGetCoursesQuery();
  const [postCourses] = usePostCoursesMutation();
  const [updateCourses] = useUpdateCoursesMutation();
  const [deleteCourses] = useDeleteCoursesMutation();
  const [assignTeacher] = useAssignTeacherMutation();
  const { posts3File } = usePosts3File();

  const handleCreateGroup = async (newGroup) => {
    let imageUrl;

    if (newGroup.image && newGroup.image.path) {
      imageUrl = await posts3File(newGroup.image);
    } else {
      imageUrl = newGroup.image;
    }

    if (update && courseData) {
      handleUpdate(courseData.id, {
        courseName: newGroup.name,
        image: imageUrl,
        description: newGroup.description,
        dateOfGraduation: newGroup.date,
      });
      toast.success("Курс успешно обновлено!");
    } else {
      postCourses({
        courseName: newGroup.name,
        image: imageUrl,
        description: newGroup.description,
        dateOfGraduation: newGroup.date,
      });
      toast.success("Курс успешно добавлено!");
    }

    setIsModalOpen(false);
    setUpdate(false);
    setCourseData(null);
  };

  const handleNavigate = (id, title) => {
    navigate(`${PATHS.ADMIN.COURSES}/${id}?role=teacher&name=${title}`);
  };

  const handleUpdate = async (id, newCourses) => {
    await updateCourses({ id, data: newCourses });
  };

  const handleAssignTeacher = async (data) => {
    try {
      await assignTeacher(data);
      toast.success("Учитель успешно добавлено!");
    } catch (error) {
      toast.error("Failed to assign teacher:", error);
    }
  };

  const handleMeatBallsClick = (action, id) => {
    if (action === "rename") {
      const selectedCourse = data.find((item) => item.id === id);
      setCourseData(selectedCourse);
      setUpdate(true);
      setIsModalOpen(true);
    } else if (action === "deleted") {
      setDeleted(id);
    } else if (action === "assignateacher") {
      setSelectedCourseId(id);
      setIsAssignTeacherModalOpen(true);
    }
  };

  useEffect(() => {
    if (deleted) {
      const deletedCourse = data?.find((item) => item.id === deleted);
      setCourseData(deletedCourse);
    }
  }, [deleted, data]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setCourseData(null);
    setUpdate(false);
  };

  return (
    <Box>
      <StyleSideBar>
        <SideBar role="ADMIN" />

        <StyleContainer>
          <StyledButton>
            <Button
              variant="cancellation"
              onClick={() => {
                setCourseData(null);
                setUpdate(false);
                setIsModalOpen(true);
              }}
            >
              + Создать Курс
            </Button>
          </StyledButton>
          <ModalCourse
            title={update ? "Изменение курса" : "Создание курса"}
            courseData={courseData}
            setOpen={handleCloseModal}
            open={isModalOpen}
            onCreateCourse={handleCreateGroup}
            onCourseData={setCourseData}
          />

          <ModalAssignTeacher
            open={isAssignTeacherModalOpen}
            onClose={() => setIsAssignTeacherModalOpen(false)}
            onAssignTeacher={handleAssignTeacher}
            courseId={selectedCourseId}
          />

          <StyledCard>
            {data?.map((item) => (
              <Card
                key={item.id}
                id={item.id}
                image={item.image}
                title={item.courseName}
                date={item.dateOfGraduation}
                description={item.description}
                onNavigate={() => handleNavigate(item.id, item.courseName)}
                onMeatBallsClick={(action) =>
                  handleMeatBallsClick(action, item.id)
                }
                meatballs={[
                  {
                    id: "1",
                    value: "assignateacher",
                    label: "Назначить учителя",
                  },
                  { id: "2", value: "rename", label: "Редактировать" },
                  { id: "3", value: "deleted", label: "Удалить" },
                ]}
              />
            ))}
          </StyledCard>
        </StyleContainer>
      </StyleSideBar>

      <Modal
        open={Boolean(deleted)}
        onClose={() => setDeleted(null)}
        headerText="Вы уверены, что хотите удалить курс?"
      >
        <Container>
          <Button variant="outlined" onClick={() => setDeleted(null)}>
            Нет
          </Button>
          <Button
            onClick={() => {
              deleteCourses(deleted);
              setDeleted(null);
            }}
          >
            Да
          </Button>
        </Container>
      </Modal>
    </Box>
  );
};

const StyledCard = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: "21px",
  marginTop: theme.spacing(3),
  marginLeft: theme.spacing(-44),
}));

const StyledButton = styled("div")(() => ({
  display: "flex",
  justifyContent: "flex-end",
  paddingRight: "94px",
  "& button": {
    width: "274px",
  },
}));

const StyleSideBar = styled("div")({
  display: "flex",
  paddingLeft: "350px",
});

const StyleContainer = styled("div")(() => ({
  width: "100%",
}));
