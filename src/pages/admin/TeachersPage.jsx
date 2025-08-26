// TeachersPage.js - обновленная версия
import { Box, styled } from "@mui/material";
import { Button } from "../../components/UI/Button";
import { useState } from "react";
import { ModalTeacher } from "../../components/admin/ModalTeacher";
import {
  useAddInstructorMutation,
  useDeleteInstructorMutation,
  useGetAllInstructorQuery,
  useUpdateInstructorMutation,
} from "../../redux/api/instructor.service";
import { TEACHERS_COLUMNS } from "../../utils";
import { Table } from "../../components/admin/TeachersTable";
import { Modal } from "../../components/UI/Modal";
import { Container } from "./GroupsPage";
import toast from "react-hot-toast";

export const TeachersPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const { data: teachers = [] } = useGetAllInstructorQuery();
  const [isDelete, setIsDelete] = useState(null);

  const [addInstructor] = useAddInstructorMutation();
  const [updateInstructor] = useUpdateInstructorMutation();
  const [deleteInstructor] = useDeleteInstructorMutation();

  const handleOpenModal = () => {
    setIsModalOpen(true);
    setIsEditing(false);
    setSelectedTeacher(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedTeacher(null);
    setIsEditing(false);
  };

  const handleEdit = (id) => {
    const teacherToEdit = teachers.find((teacher) => teacher.id === id);
    console.log(teacherToEdit);

    if (teacherToEdit) {
      setSelectedTeacher(teacherToEdit);
      setIsEditing(true);
      setIsModalOpen(true);
    }
  };

  const handleDelete = (id) => {
    setIsDelete(id);
  };

  const handleAddTeacher = (data) => {
    if (isEditing) {
      updateInstructor({
        id: data?.id,
        data: {
          firstName: data?.username,
          lastName: data?.surname,
          phoneNumber: data?.number,
          email: data?.email,
          specialization: data?.specialization,
        },
      });
      toast.success("Учитель успешно изменен!");
    } else {
      addInstructor({
        firstName: data?.username,
        lastName: data?.surname,
        phoneNumber: data?.number,
        email: data?.email,
        specialization: data?.specialization,
      });
      toast.success("Учитель успешно добавлен!");
    }

    handleCloseModal();
  };

  const handleUpdateTeacher = (data) => {
    console.log(selectedTeacher);

    updateInstructor({
      id: selectedTeacher.id,
      data: {
        firstName: data?.username,
        lastName: data?.surname,
        phoneNumber: data?.number,
        email: data?.email,
        specialization: data?.specialization,
      },
    });
    handleCloseModal();
  };

  const cancelDelete = () => {
    setIsDelete(false);
  };

  const confirmDelete = () => {
    deleteInstructor(isDelete);
    setIsDelete();
    toast.success("Учитель успешно удален!");
  };
  return (
    <MainBox>
      <ButtonBox>
        <Button variant="cancellation" onClick={handleOpenModal}>
          + Добавить учителя
        </Button>
      </ButtonBox>

      <TableBox>
        <Table
          data={teachers}
          columns={TEACHERS_COLUMNS}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </TableBox>

      <ModalTeacher
        open={isModalOpen}
        onClose={handleCloseModal}
        onAddTeacher={handleAddTeacher}
        onUpdateTeacher={handleUpdateTeacher}
        teacherData={selectedTeacher}
        isEditing={isEditing}
      />
      <Modal
        open={isDelete}
        onClose={() => setIsDelete(false)}
        headerText="Вы точно хотите удалить?"
      >
        <Container>
          <Button variant="outlined" onClick={cancelDelete}>
            Нет
          </Button>
          <Button onClick={confirmDelete}>Да</Button>
        </Container>
      </Modal>
    </MainBox>
  );
};

const MainBox = styled(Box)(({ theme }) => ({
  padding: "20px",
  width: "1263px",
  backgroundColor: "#EFF0F4",
  marginLeft: theme.spacing(-4),
  marginTop: theme.spacing(-3),
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
}));

const ButtonBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
  marginBottom: "10px",
  width: "199px",
  marginLeft: theme.spacing(128),
}));

const TableBox = styled(Box)({
  width: "100%",
  backgroundColor: "#fff",
  borderRadius: "8px",
  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
  padding: "10px",
});
