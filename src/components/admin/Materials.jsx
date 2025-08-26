import { Box, styled, Typography } from "@mui/material";
import { useState } from "react";
import { Select } from "../UI/Select";
import { Icons } from "../../assets";
import VideoLesson from "./LessonModals/VideoLesson";
import Presentation from "./LessonModals/Presentation";
import Link from "./LessonModals/Link";

const options = [
  { label: "Видеоурок", value: "video" },
  { label: "Презентация", value: "presentation" },
  { label: "Задание", value: "task" },
  { label: "Ссылка", value: "link" },
  { label: "Тест", value: "test" },
];

const Materials = ({ lessonTitle, lessonId }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [modalData, setModalData] = useState(null);
  const [lessonItems, setLessonItems] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  const handleSelect = (option) => {
    setSelectedOption(option);
    setOpenModal(true);
    setModalData(null);
  };

  const handleAddItem = (data) => {
    if (selectedOption) {
      setLessonItems((prevItems) => [
        ...prevItems,
        {
          id: Date.now(),
          ...data,
          type: selectedOption.value,
          label: selectedOption.label,
        },
      ]);
      setSelectedOption(null);
      setOpenModal(false);
    }
  };

  const handleEditItem = (index) => {
    const item = lessonItems[index];
    setModalData({ ...item, index });
    setSelectedOption({ value: item.type, label: item.label });
    setOpenModal(true);
  };

  const handleUpdateItem = (updatedData) => {
    setLessonItems((prevItems) =>
      prevItems.map((item) =>
        item.id === modalData.id
          ? { ...updatedData, type: item.type, label: item.label }
          : item
      )
    );
    setModalData(null);
    setOpenModal(false);
  };

  return (
    <Box>
      <Typography>{lessonTitle}</Typography>
      <Box>
        <Select
          options={options}
          selectedOption={selectedOption}
          onSelect={handleSelect}
          placeholder="Добавить "
        />
      </Box>

      {openModal && selectedOption?.value === "video" && (
        <VideoLesson
          data={modalData}
          lessonId={lessonId}
          onSave={modalData ? handleUpdateItem : handleAddItem}
          onClose={() => setOpenModal(false)}
        />
      )}
      {openModal && selectedOption?.value === "presentation" && (
        <Presentation
          lessonId={lessonId}
          data={modalData}
          onSave={modalData ? handleUpdateItem : handleAddItem}
          onClose={() => setOpenModal(false)}
        />
      )}
      <Link
        data={modalData}
        lessonId={lessonId}
        open={openModal && selectedOption?.value === "link"}
        onSave={modalData ? handleUpdateItem : handleAddItem}
        onClose={() => setOpenModal(false)}
      />
    </Box>
  );
};

export default Materials;

const StyledList = styled(Box)(() => ({
  marginTop: "16px",
}));

const StyledItem = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "8px",
  backgroundColor: "#f9f9f9",
  borderRadius: "8px",
  marginBottom: "8px",
  "&:hover div": {
    display: "flex",
  },
}));

const IconButtons = styled(Box)(() => ({
  display: "none",
  gap: "8px",
}));

const EditButton = styled(Box)(() => ({
  cursor: "pointer",
  color: "#1a73e8",
}));

const DeleteButton = styled(Box)(() => ({
  cursor: "pointer",
  color: "#d32f2f",
}));
