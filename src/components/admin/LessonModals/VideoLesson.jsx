import { Modal } from "../../UI/Modal";
import Input from "../../UI/input/Input";
import { Button } from "../../UI/Button";
import { useState } from "react";
import { Box, styled } from "@mui/material";
import { usePostVideoLessonMutation } from "../../../redux/api/course.service";

const VideoLesson = ({ lessonId }) => {
  const [open, setOpen] = useState(true);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [lessonLink, setLessonLink] = useState("");
  const [postVideoLesson] = usePostVideoLessonMutation();

  const handleCancel = () => {
    setTitle("");
    setDescription("");
    setLessonLink("");
  };

  const handleOpenOrClose = () => {
    setOpen((prev) => !prev);
  };
  const handleAdd = () => {
    postVideoLesson({
      lessonId: lessonId,
      data: {
        name: title,
        description,
        link: lessonLink,
      },
    });
    handleCancel();
    handleClose();
  };

  const handleClose = () => {
    setOpen(false);
  };
  return (
    <Modal
      open={open}
      headerText="Добавить видеоурок"
      onClose={handleOpenOrClose}
    >
      <StyledMainBox>
        <StyledInputsBox>
          <Input
            placeholder="Введите название видеоурока"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Input
            placeholder="Введите описание видеоурока"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <Input
            placeholder="Вставьте ссылку видеоурока"
            value={lessonLink}
            onChange={(e) => setLessonLink(e.target.value)}
          />
        </StyledInputsBox>
        <StyledBox>
          <StyledButtonsbox>
            <Button variant="outlined" onClick={handleOpenOrClose}>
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

export default VideoLesson;

const StyledMainBox = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
}));

const StyledInputsBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: "12px",
  width: "491px",
  marginLeft: theme.spacing(1.4),
}));

const StyledBox = styled(Box)(() => ({
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "flex-end",
  width: "500px",
}));

const StyledButtonsbox = styled(Box)(() => ({
  display: "flex",
  width: "220px",
  gap: "10px",
}));
