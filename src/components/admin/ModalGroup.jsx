import { useState, useEffect } from "react";
import { Modal } from "../UI/Modal";
import Input from "../UI/input/Input";
import { Button } from "../UI/Button";
import { Box, styled } from "@mui/material";
import { useDropzone } from "react-dropzone";
import { Icons } from "../../assets";

export const ModalGroup = ({
  title,
  groupData,
  open,
  setOpen,
  onCreateGroup,
}) => {
  const [groupName, setGroupName] = useState("");
  const [groupDate, setGroupDate] = useState("");
  const [groupDescription, setGroupDescription] = useState("");
  const [groupPhoto, setGroupPhoto] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (groupData) {
      setGroupName(groupData.groupName || "");
      setGroupDate(groupData.dateOfGraduate || "");
      setGroupDescription(groupData.description || "");
      setGroupPhoto(groupData.image || null);

      if (groupData.image) {
        if (groupData.image instanceof File) {
          setPreviewUrl(URL.createObjectURL(groupData.image));
        } else {
          setPreviewUrl(groupData.image);
        }
      }
    }
  }, [groupData]);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (
      file &&
      ["image/jpeg", "image/png", "image/gif", "image/webp"].includes(file.type)
    ) {
      setGroupPhoto(file);

      const fileUrl = URL.createObjectURL(file);
      setPreviewUrl(fileUrl);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "image/jpeg": [],
      "image/png": [],
      "image/gif": [],
      "image/webp": [],
    },
    onDrop: handleDrop,
    multiple: false,
    maxFiles: 1,
  });

  const removePhotoHandler = (e) => {
    e.stopPropagation();
    setGroupPhoto(null);

    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
  };

  const closeHandler = () => {
    setOpen(false);

    setGroupName("");
    setGroupDate("");
    setGroupDescription("");
    setGroupPhoto(null);

    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
  };

  const addGroupHandler = () => {
    if (!groupName.trim()) return;

    onCreateGroup({
      image: groupPhoto,
      groupName,
      dateOfGraduation: groupDate,
      description: groupDescription,
    });

    setOpen(false);

    setGroupName("");
    setGroupDate("");
    setGroupDescription("");
    setGroupPhoto(null);

    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
  };

  return (
    <Modal open={Boolean(open)} onClose={closeHandler} headerText={title}>
      <StyledIconWrapper {...getRootProps()}>
        <input {...getInputProps()} />
        {previewUrl ? (
          <ImageContainer>
            <PreviewImage src={previewUrl} alt="Group" />
            <RemoveIcon onClick={removePhotoHandler}>
              <Icons.Cancel />
            </RemoveIcon>
          </ImageContainer>
        ) : (
          <StyledIcons>
            <Icons.Photo />
          </StyledIcons>
        )}
      </StyledIconWrapper>
      <FileInfoText>
        <p>Нажмите на иконку, чтобы загрузить, или перетащите фото</p>
      </FileInfoText>
      <StyledInputs>
        <Input
          type="text"
          placeholder="Название группы"
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
        />
        <Input
          type="date"
          value={groupDate}
          onChange={(e) => setGroupDate(e.target.value)}
        />
      </StyledInputs>
      <StyledTextArea
        placeholder="Описание группы"
        value={groupDescription}
        onChange={(e) => setGroupDescription(e.target.value)}
      />
      <ButtonContainer>
        <Button variant="outlined" onClick={closeHandler}>
          Отмена
        </Button>
        <Button
          onClick={addGroupHandler}
          type="submit"
          disabled={!groupName.trim()}
        >
          {groupData?.id ? "Сохранить" : "Добавить"}
        </Button>
      </ButtonContainer>
    </Modal>
  );
};

const StyledIconWrapper = styled(Box)({
  textAlign: "center",
  padding: "20px",
  borderRadius: "10px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const FileInfoText = styled("div")({
  textAlign: "center",
  marginBottom: "20px",
  "& p": {
    color: "#8D949E",
    fontSize: "14px",
    maxWidth: "241px",
    margin: "0 auto",
  },
});

const StyledInputs = styled(Box)({
  display: "flex",
  gap: "10px",
  marginBottom: "16px",
});

const ButtonContainer = styled(Box)({
  display: "flex",
  justifyContent: "flex-end",
  gap: "10px",
  marginTop: "20px",
  "& button": {
    maxWidth: "110px",
  },
});

const StyledTextArea = styled("textarea")({
  width: "100%",
  padding: "10px",
  borderRadius: "10px",
  border: "1px solid #D4D4D4",
  resize: "none",
  height: "120px",
  fontSize: "16px",
  fontFamily: "inherit",
  outline: "none",
  "&:focus": {
    borderColor: "#1976d2",
  },
});

const StyledIcons = styled("span")({
  background: "#E2E4E8",
  height: "145px",
  width: "173px",
  borderRadius: "10px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  "& svg": {
    width: "75px",
    height: "65px",
    fill: "grey",
  },
  "& svg path": {
    fill: "#979797",
  },
});

const ImageContainer = styled("div")({
  position: "relative",
  height: "200px",
  width: "200px",
  borderRadius: "8px",
  overflow: "hidden",
});

const PreviewImage = styled("img")({
  height: "100%",
  width: "100%",
  borderRadius: "8px",
  objectFit: "cover",
  display: "block",
});

const RemoveIcon = styled("span")({
  position: "absolute",
  top: "8px",
  right: "8px",
  cursor: "pointer",
  zIndex: 2,
  backgroundColor: "rgba(0,0,0,0.3)",
  borderRadius: "50%",
  padding: "2px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  "& svg": {
    width: "20px",
    height: "20px",
  },
  "& svg path": {
    fill: "white",
  },
});
