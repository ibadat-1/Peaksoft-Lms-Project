import { useState, useRef } from "react";
import { Modal } from "../UI/Modal";
import Input from "../UI/input/Input";
import { Box, styled } from "@mui/material";
import { Button } from "../UI/Button";
import { Select } from "../UI/Select";
import { useGetGroupQuery } from "../../redux/api/group.service";
import { useGroupImport } from "../../hooks/usePosts3File";

export const ModalImport = ({ open, onClose }) => {
  const [file, setFile] = useState(null);
  const [selectedOptionGroup, setSelectedOptionGroup] = useState("");
  const { data = [] } = useGetGroupQuery();
  const { addImport } = useGroupImport();
  const fileInputRef = useRef(null);

  const handleClose = () => {
    onClose(false);
  };

  const handleFileClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleSelectGroupChange = (option) => {
    setSelectedOptionGroup(option);
  };

  const handleAddClick = async () => {
    if (!file || !selectedOptionGroup) {
      console.log("Вы не выбрали файл или группу. Пожалуйста, выберите оба.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file, file.name);

    try {
      await addImport({
        id: selectedOptionGroup.value,
        formData,
      }).unwrap();
      handleClose();
    } catch (error) {
      console.error("Ошибка при загрузке файла:", error);
    }
    handleClose();
    setFile(null);
    setSelectedOptionGroup("");
  };

  const TransformedData = data?.reduce((acc, item) => {
    return [...acc, { label: item.groupName, value: item.id }];
  }, []);

  return (
    <Modal open={open} headerText="Импорт Excel в БД">
      <Select
        placeholder="Выберите группу"
        options={TransformedData}
        selectedOption={selectedOptionGroup}
        onSelect={handleSelectGroupChange}
      />

      <StyledInput>
        <Input
          placeholder="Выберите Excel файл для импорта"
          value={file ? file.name : ""}
          disabled
        />
        <StyledFileInputButton onClick={handleFileClick}>
          Обзор ...
        </StyledFileInputButton>

        <input
          ref={fileInputRef}
          type="file"
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
      </StyledInput>

      <StyledButtonModal>
        <StyledButtonOff onClick={handleClose}>Отмена</StyledButtonOff>
        <StyledButtonAdd onClick={handleAddClick}>Добавить</StyledButtonAdd>
      </StyledButtonModal>
    </Modal>
  );
};

const StyledInput = styled(Box)(() => ({
  display: "flex",
  gap: "10px",
  marginTop: "15px",
}));

const StyledFileInputButton = styled(Button)(() => ({
  backgroundColor: "#fff",
  color: "#3772FF",
  border: "2px solid #3772FF",
  padding: "6px 12px",
  cursor: "pointer",
  height: "40px",
  borderRadius: "10px",
  width: "160px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledButtonModal = styled(Box)(() => ({
  display: "flex",
  gap: "10px",
  paddingLeft: "260px",
  paddingTop: "15px",
}));

const StyledButtonOff = styled(Button)(() => ({
  backgroundColor: "#fff",
  color: "#3772FF",
  border: "2px solid #3772FF",
  width: "250px",
  borderRadius: "6px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "40px",
}));

const StyledButtonAdd = styled(Button)(() => ({
  width: "300px",
}));
