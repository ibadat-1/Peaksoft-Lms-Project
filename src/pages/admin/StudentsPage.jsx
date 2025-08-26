import React, { useState } from "react";
import { Box, styled } from "@mui/material";
import { Table } from "../../components/admin/TeachersTable";
import { Button } from "../../components/UI/Button";
import { Icons } from "../../assets";
import { Select } from "../../components/UI/Select";
import { ModalStudent } from "../../components/admin/ModalStudent";
import { ModalImport } from "../../components/admin/ModalImport";
import {
  useGetAllStudentsQuery,
  useDeleteStudentMutation,
} from "../../redux/api/student.service";
import { STUDENTS_COLUMNS } from "../../utils";
import { Modal } from "../../components/UI/Modal";
import { Container } from "./GroupsPage";
import toast from "react-hot-toast";

const options = [
  { label: "Все", value: "all" },
  { label: "Онлайн", value: "ONLINE" },
  { label: "Оффлайн", value: "OFFLINE" },
];

const StudentsPage = () => {
  const [selected, setSelected] = useState(null);
  const [isImportModalOpen, setIsImportModalopen] = useState(false);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [currentStudent, setCurrentStudent] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [studentIdToDelete, setStudentIdToDelete] = useState(null);

  const { data = [] } = useGetAllStudentsQuery({ page: 1, size: 10 });
  const [deleteStudent] = useDeleteStudentMutation();

  const handleEdit = (id) => {
    const studentToEdit = data?.studentResponses?.find(
      (student) => student.id === id
    );
    if (studentToEdit) {
      setCurrentStudent(studentToEdit);
      setIsEditing(true);
      setIsStudentModalOpen(true);
    }
  };

  const handleOpenImportModal = () => {
    setIsImportModalopen(true);
  };

  const handleOpenStudentModal = () => {
    setIsEditing(false);
    setCurrentStudent(null);
    setIsStudentModalOpen(true);
  };

  const handleCloseImportModal = () => {
    setIsImportModalopen(false);
  };

  const handleCloseStudentModal = () => {
    setIsStudentModalOpen(false);
    setIsEditing(false);
    setCurrentStudent(null);
  };

  const handleSelectClick = (option) => {
    setSelected(option);
  };

  const handleDelete = (id) => {
    setStudentIdToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (studentIdToDelete !== null) {
      deleteStudent(studentIdToDelete);
      setIsDeleteModalOpen(false);
      setStudentIdToDelete(null);
      toast.success("Студент успешно удален!");
    }
  };

  const cancelDelete = () => {
    setIsDeleteModalOpen(false);
    setStudentIdToDelete(null);
  };

  const currentFiltered = data?.studentResponses?.filter(
    (item) =>
      !selected ||
      selected.value === "all" ||
      item.studyFormat === selected.value
  );

  return (
    <MainContainer>
      <TopBar>
        <SelectWrapper>
          <Select
            options={options}
            selectedOption={selected}
            onSelect={handleSelectClick}
            placeholder="Формат обучения"
          />
        </SelectWrapper>
        <ButtonsWrapper>
          <FirstButton>
            <Button variant="outlined" onClick={handleOpenImportModal}>
              <Icons.ImportBlue />
              Импорт Excel
            </Button>
          </FirstButton>
          <SecondButton>
            <Button variant="cancellation" onClick={handleOpenStudentModal}>
              + Добавить студента
            </Button>
          </SecondButton>
        </ButtonsWrapper>
      </TopBar>

      <TableContainer>
        <Table
          data={currentFiltered}
          columns={STUDENTS_COLUMNS}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </TableContainer>

      <ModalStudent
        open={isStudentModalOpen}
        onClose={handleCloseStudentModal}
        studentToEdit={currentStudent}
        isEditing={isEditing}
      />

      <ModalImport open={isImportModalOpen} onClose={handleCloseImportModal} />

      <Modal open={isDeleteModalOpen} headerText="Вы точно хотите удалить?">
        <Container>
          <Button variant="outlined" onClick={cancelDelete}>
            Нет
          </Button>
          <Button onClick={confirmDelete}>Да</Button>
        </Container>
      </Modal>
    </MainContainer>
  );
};

export default StudentsPage;

const FirstButton = styled(Box)({
  width: "199px",
});

const SecondButton = styled(Box)({
  width: "209px",
});

const MainContainer = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(-3),
  padding: "20px",
  width: "1263px",
  backgroundColor: "#EFF0F4",
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  marginLeft: theme.spacing(-4),
}));

const TopBar = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "10px",
});

const SelectWrapper = styled(Box)({
  width: "200px",
  "&::placeholder": {
    color: "#3772FF",
  },
  border: "1px solid #3772FF",
  borderRadius: "10px",
});

const ButtonsWrapper = styled(Box)({
  display: "flex",
  gap: "10px",
});

const TableContainer = styled(Box)({
  width: "100%",
  backgroundColor: "#fff",
  borderRadius: "8px",
  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
  padding: "10px",
});
