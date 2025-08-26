import { useState, useEffect } from "react";
import { Modal } from "../UI/Modal";
import { Button } from "../UI/Button";
import Input from "../UI/input/Input";
import { Box, styled, Checkbox } from "@mui/material";
import { ButtonContainer } from "./ModalCourse";
import { Icons } from "../../assets";
import { useGetAllInstructorQuery } from "../../redux/api/instructor.service";

export const ModalAssignTeacher = ({
  open,
  onClose,
  onAssignTeacher,
  courseId,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTeachers, setSelectedTeachers] = useState([]);
  const { data: fetchedTeachers = [] } = useGetAllInstructorQuery();
  const [filteredTeachers, setFilteredTeachers] = useState([]);

  useEffect(() => {
    setFilteredTeachers(fetchedTeachers);
  }, [fetchedTeachers]);

  useEffect(() => {
    if (!fetchedTeachers.length) return;

    if (searchTerm.trim() === "") {
      setFilteredTeachers(fetchedTeachers);
    } else {
      const filtered = fetchedTeachers.filter((teacher) =>
        teacher.fullName.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredTeachers(filtered);
    }
  }, [searchTerm, fetchedTeachers]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleTeacherSelect = (teacherId) => {
    setSelectedTeachers((prevSelected) =>
      prevSelected.includes(teacherId)
        ? prevSelected.filter((id) => id !== teacherId)
        : [...prevSelected, teacherId]
    );
  };

  const clearSearch = () => {
    setSearchTerm("");
  };

  const handleAssign = () => {
    if (selectedTeachers.length > 0) {
      const assignedTeachers = fetchedTeachers
        .filter((t) => selectedTeachers.includes(t.id))
        .map((t) => ({
          teacherId: t.id,
          teacherName: `${t.fullName} ${t.lastName}`,
        }));

      onAssignTeacher({
        instructorsId: assignedTeachers.map((t) => t.teacherId),
        courseId: courseId,
      });
      onClose();
    }
  };

  return (
    <Modal open={open} headerText="Назначить учителя" onClose={onClose}>
      <ContainerList>
        {selectedTeachers?.map((id) => {
          const teacher = fetchedTeachers.find((t) => t.id === id);
          return teacher ? <p key={id}>{teacher.fullName}</p> : null;
        })}
      </ContainerList>

      <SearchContainer>
        <SearchInput
          type="text"
          placeholder="Айсулуу Мырзабекова"
          value={searchTerm}
          onChange={handleSearchChange}
        />
        {searchTerm && (
          <ClearButton onClick={clearSearch}>
            <Icons.Cancel />
          </ClearButton>
        )}
      </SearchContainer>

      <TeachersList>
        {filteredTeachers.map((teacher) => (
          <TeacherItem key={teacher.id}>
            <TeacherName>{teacher.fullName}</TeacherName>
            <Checkbox
              checked={selectedTeachers.includes(teacher.id)}
              onChange={() => handleTeacherSelect(teacher.id)}
            />
          </TeacherItem>
        ))}
      </TeachersList>

      <ButtonContainer>
        <Button variant="outlined" onClick={onClose}>
          Отмена
        </Button>
        <Button onClick={handleAssign} disabled={!selectedTeachers.length}>
          Добавить
        </Button>
      </ButtonContainer>
    </Modal>
  );
};

const ContainerList = styled("div")({});
const SearchContainer = styled(Box)(() => ({
  position: "relative",
  width: "100%",
  marginBottom: "15px",
}));
const SearchInput = styled(Input)(() => ({
  width: "100%",
}));
const ClearButton = styled("div")(() => ({
  position: "absolute",
  right: "10px",
  top: "50%",
  transform: "translateY(-50%)",
  cursor: "pointer",
  "& svg": {
    width: "20px",
    height: "20px",
  },
  "& svg path": {
    fill: "#8D949E",
  },
}));
const TeachersList = styled(Box)(() => ({
  maxHeight: "350px",
  overflowY: "auto",
  marginBottom: "20px",
  border: "1px solid #E2E4E8",
  borderRadius: "8px",
}));
const TeacherItem = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "12px 16px",
  borderBottom: "1px solid #E2E4E8",
  "&:last-child": {
    borderBottom: "none",
  },
  "&:hover": {
    backgroundColor: "#F8F9FA",
  },
}));
const TeacherName = styled("div")(() => ({
  fontSize: "16px",
  fontWeight: 400,
}));
