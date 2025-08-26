import React, { useState } from "react";
import { styled } from "@mui/material";
import { Table } from "../../components/UI/Table";

import { Button } from "../../components/UI/Button";
import { Icons } from "../../assets";
import { Modal } from "../../components/UI/Modal";
import Breadcrumbs from "../../components/UI/BreadCrumbs";
import {
  useAddGroupToCousesMutation,
  useGetAllGroupQuery,
  useGetAllStudentsByCourseQuery,
  useGetGroupByCourseQuery,
} from "../../redux/api/course.service";
import { useParams } from "react-router-dom";
import { ColumnsTabledata } from "../../utils/general/DataTable";
import { Select } from "../../components/UI/Select";
import { useGetGroupQuery } from "../../redux/api/group.service";
import toast from "react-hot-toast";

const paths = [
  {
    title: "Курсы",
    url: "/instructor/my-course/",
  },
  {
    title: "Data Engineer",
    url: "/instructor/my-course/",
  },
  {
    title: "Студенты",
    url: "#",
  },
];

export const GroupseTable = () => {
  const { id } = useParams();

  const [openModal, setOpenModal] = useState(false);
  const [selectedOptionGroup, setSelectedOptionGroup] = useState({});

  const { data } = useGetAllStudentsByCourseQuery(id);
  const { data: groups = [] } = useGetAllGroupQuery();
  console.log(groups);

  const [addGroupToCouses] = useAddGroupToCousesMutation();

  const handleModal = () => {
    setOpenModal(true);
  };

  const closeModal = () => {
    setOpenModal(false);
  };

  const handleSelectGroupChange = (option) => {
    setSelectedOptionGroup(option);
  };

  const transformedGroup = groups.map((item) => {
    return { value: item.id, label: item.groupName };
  });

  const handleAddGroupToCourse = async () => {
    try {
      await addGroupToCouses({
        groupId: selectedOptionGroup.value,
        courseId: id,
      }).unwrap();
      setOpenModal();
      toast.success("Успешно добавлено!");
    } catch (error) {
      toast.error(error.data.message);
    }
  };

  return (
    <>
      <StyledContainer>
        <div
          style={{
            paddingLeft: "30px",
          }}
        >
          <Breadcrumbs path={paths} />
        </div>
        <StyledBtn onClick={handleModal}>
          <Icons.Students style={{ stroke: "#fff" }} /> Добавить группу в курс
        </StyledBtn>
        <Modal
          open={openModal}
          onClose={closeModal}
          headerText={"Добавить студентов группы в курс"}
        >
          <StyledWrapperModalContent>
            <Select
              options={transformedGroup}
              selectedOption={selectedOptionGroup}
              onSelect={handleSelectGroupChange}
              placeholder="Группа"
            />
            <StyledWrapperBtn>
              <Button onClick={() => closeModal()} variant="outlined">
                Отмена
              </Button>
              <Button onClick={handleAddGroupToCourse}>Добавить</Button>
            </StyledWrapperBtn>
          </StyledWrapperModalContent>
        </Modal>
      </StyledContainer>
      <Table columns={ColumnsTabledata} data={data?.studentResponses} />
    </>
  );
};
const StyledWrapperModalContent = styled("div")({
  display: "flex",
  gap: "20px",
  flexDirection: "column",
});

const StyledWrapperBtn = styled("div")({
  display: "flex",
  gap: "15px",
  position: "relative",
  left: "16rem",
});

const StyledBtn = styled(Button)({
  display: "flex",
  gap: "10px",
  height: "50px",
  borderRadius: "10px",
});

const StyledContainer = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: "35rem",
});
