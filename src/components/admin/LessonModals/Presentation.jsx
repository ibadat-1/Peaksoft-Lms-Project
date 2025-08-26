import { Box, styled } from "@mui/material";
import Input from "../../UI/input/Input";
import { Button } from "../../UI/Button";
import { Modal } from "../../UI/Modal";
import { useState } from "react";
import { usePostPresentationLessonMutation } from "../../../redux/api/course.service";

const Presentation = ({ onClose, lessonId }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [postPresentationLesson] = usePostPresentationLessonMutation();

  const handleCancel = () => {
    setTitle("");
    setDescription("");
    setFile(null);
    onClose();
  };

  const handleAdd = () => {
    console.log(file.name);

    postPresentationLesson({
      lessonId: lessonId,
      data: {
        name: title,
        description,
        linkPptFile: file?.name,
      },
    });
    handleCancel();
  };

  return (
    <Modal open={true} headerText="Добавить презентацию">
      <StyledMainBox>
        <StyledInputsBox>
          <Input
            placeholder="Введите название презентации"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            placeholder="Введите описание презентации"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </StyledInputsBox>
        <StyledFileBox>
          <StyledInputFile>
            <input
              type="file"
              accept=".ppt,.pptx, .pdf"
              style={{ display: "none" }}
              onChange={(e) => setFile(e.target.files[0])}
              id="fileInput"
            />
            {file ? file.name : "Выберите файл в формате ppt"}
          </StyledInputFile>
          <StyledButtonFile>
            <Button
              variant="outlined"
              onClick={() => document.getElementById("fileInput").click()}
            >
              Обзор...
            </Button>
          </StyledButtonFile>
        </StyledFileBox>

        <StyledBox>
          <StyledButtonsbox>
            <Button variant="outlined" onClick={handleCancel}>
              Отмена
            </Button>
            <Button variant="cancellation" onClick={handleAdd}>
              Добавить
            </Button>
          </StyledButtonsbox>
        </StyledBox>
      </StyledMainBox>
    </Modal>
  );
};

export default Presentation;

const StyledMainBox = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: "15px",
  flexDirection: "column",
  marginLeft: theme.spacing(1.4),
}));

const StyledInputsBox = styled(Box)(() => ({
  width: "491px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
}));

const StyledFileBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  gap: "12px",
}));

const StyledInputFile = styled(Box)(() => ({
  width: "369px",
  border: "1px solid #D4D4D4",
  height: "42px",
  borderRadius: "10px",
  display: "flex",
  alignItems: "center",
  paddingLeft: "10px",
  color: "#8D949E",
}));

const StyledButtonFile = styled(Box)(() => ({
  width: "110px",
}));

const StyledButtonsbox = styled(Box)(() => ({
  display: "flex",
  width: "220px",
  gap: "10px",
}));

const StyledBox = styled(Box)(() => ({
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "flex-end",
  width: "493px",
}));
