import { useEffect, useState } from "react";
import { Modal } from "../UI/Modal";
import { Icons } from "../../assets";
import Input from "../UI/input/Input";
import { Button } from "../UI/Button";
import { Box, styled } from "@mui/material";
import { useDropzone } from "react-dropzone";

export const ModalCourse = ({
  open,
  setOpen,
  onCreateCourse,
  title,
  courseData,
  onCourseData,
}) => {
  const [courseName, setCourseName] = useState("");
  const [courseDate, setCourseDate] = useState("");
  const [courseDescription, setCourseDescription] = useState("");
  const [coursePhoto, setCoursePhoto] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (courseData) {
      setCourseName(courseData.courseName || "");
      setCourseDate(courseData.dateOfGraduation || "");
      setCourseDescription(courseData.description || "");
      setCoursePhoto(courseData.image || null);

      if (courseData.image) {
        if (courseData.image instanceof File) {
          setPreviewUrl(URL.createObjectURL(courseData.image));
        } else {
          setPreviewUrl(courseData.image);
        }
      }
    }
  }, [courseData]);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    console.log(file);

    if (
      file &&
      ["image/jpeg", "image/png", "image/gif", "image/webp"].includes(file.type)
    ) {
      setCoursePhoto(file);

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

  const closeHandler = () => {
    setOpen(false);
    onCourseData({});

    setCourseDate("");
    setCourseDescription("");
    setCourseName("");
    setCoursePhoto(null);

    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
  };

  const addCourseHandler = () => {
    onCreateCourse({
      image: coursePhoto,
      name: courseName,
      date: courseDate,
      description: courseDescription,
    });

    setOpen(false);

    setCourseDate("");
    setCourseDescription("");
    setCourseName("");
    setCoursePhoto(null);

    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
  };

  const removePhotoHandler = (e) => {
    e.stopPropagation();
    setCoursePhoto(null);

    // Очищаем URL превью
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
          <PreviewContainer>
            <PreviewImage src={previewUrl} alt="Course Preview" />
            <RemoveIcon onClick={removePhotoHandler}>
              <Icons.Cancel />
            </RemoveIcon>
          </PreviewContainer>
        ) : (
          <StyledIcons>
            <Icons.Photo />
          </StyledIcons>
        )}
      </StyledIconWrapper>
      <FileInfoText>
        <p>Нажмите на иконку чтобы загрузить или перетащите фото</p>
      </FileInfoText>

      <StyledInputs>
        <Input
          type="text"
          placeholder="Название курса"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
        />
        <Input
          type="date"
          value={courseDate}
          onChange={(e) => setCourseDate(e.target.value)}
        />
      </StyledInputs>

      <StyledTextArea
        placeholder="Описание курса"
        value={courseDescription}
        onChange={(e) => setCourseDescription(e.target.value)}
      />
      <ButtonContainer>
        <Button variant="outlined" onClick={closeHandler}>
          Отмена
        </Button>
        <Button
          onClick={addCourseHandler}
          disabled={!courseName.trim() || !courseDate.trim()}
        >
          {courseData?.id ? "Сохранить" : "Добавить"}
        </Button>
      </ButtonContainer>
    </Modal>
  );
};

const StyledIconWrapper = styled(Box)(({ theme }) => ({
  textAlign: "center",
  color: theme.palette.text.secondary,
  borderRadius: "10px",
  cursor: "pointer",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: theme.spacing(2),
}));

const PreviewContainer = styled("div")({
  position: "relative",
  background: "#E2E4E8",
  height: "250px",
  width: "250px",
  borderRadius: "8px",
  overflow: "hidden",
});

const PreviewImage = styled("img")({
  width: "100%",
  height: "100%",
  objectFit: "cover",
  borderRadius: "8px",
  display: "block",
});

const FileInfoText = styled("div")({
  display: "flex",
  justifyContent: "center",
  marginBottom: "26px",
  "& p": {
    color: "#8D949E",
    maxWidth: "241px",
    textAlign: "center",
    fontSize: "14px",
    fontWeight: "400",
  },
});

const StyledInputs = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1.25),
  marginBottom: theme.spacing(2),
}));

const StyledTextArea = styled("textarea")({
  width: "100%",
  padding: "10px 18px",
  borderRadius: "10px",
  border: "1px solid #D4D4D4",
  resize: "none",
  height: "123px",
  fontSize: "16px",
  fontWeight: "400",
  fontFamily: "inherit",
  outline: "none",
  "&:focus": {
    borderColor: "#1976d2",
  },
});

export const ButtonContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
  gap: theme.spacing(1.25),
  width: "100%",
  alignItems: "center",
  height: "50px",
  marginTop: theme.spacing(2),
  "& button:first-of-type": {
    width: "103px",
  },
  "& button:last-child": {
    width: "117px",
  },
}));

const StyledIcons = styled("span")({
  "& svg": {
    width: "150px",
    height: "100px",
    fill: "grey",
  },
  "& svg path": {
    fill: "#979797",
  },
});

const RemoveIcon = styled("span")(({ theme }) => ({
  position: "absolute",
  top: theme.spacing(1),
  right: theme.spacing(1),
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
}));
