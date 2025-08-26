import { useState } from "react";
import { Modal } from "../../UI/Modal";
import Input from "../../UI/input/Input";
import { Button } from "../../UI/Button";
import { Box, styled } from "@mui/material";
import { useAddLinkToCourseMutation } from "../../../redux/api/course.service";

const Link = ({ onClose, open, data, lessonId }) => {
  const [text, setText] = useState(data?.text || "");
  const [link, setLink] = useState(data?.link || "");
  const [addLinkToCourse] = useAddLinkToCourseMutation();

  const handleCancel = () => {
    setText("");
    setLink("");
    onClose();
  };

  const handleAdd = () => {
    if (!link.trim()) return;
    addLinkToCourse({
      lessonId,
      data: {
        text,
        link,
      },
    });
    handleCancel();
  };

  return (
    <Modal open={open} headerText="Добавить ссылку">
      <StyledMainBox>
        <StyledInputsBox>
          <Input
            placeholder="Отображаемый текст"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Input
            placeholder="Вставьте ссылку"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />
        </StyledInputsBox>
        <StyledBox>
          <StyledButtonsbox>
            <Button variant="outlined" onClick={handleCancel}>
              Отмена
            </Button>
            <Button
              variant="cancellation"
              onClick={handleAdd}
              disabled={!link.trim()}
            >
              Добавить
            </Button>
          </StyledButtonsbox>
        </StyledBox>
      </StyledMainBox>
    </Modal>
  );
};

export default Link;

const StyledMainBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  marginLeft: theme.spacing(1.4),
}));

const StyledInputsBox = styled(Box)(() => ({
  width: "491px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
}));

const StyledBox = styled(Box)(() => ({
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "flex-end",
  width: "493px",
}));

const StyledButtonsbox = styled(Box)(() => ({
  display: "flex",
  width: "220px",
  gap: "10px",
}));
