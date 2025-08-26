import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { styled } from "@mui/material";
import Input from "../../../components/UI/input/Input";
import { Modal } from "../../../components/UI/Modal";
import { Button } from "../../../components/UI/Button";
import {
  useAddLessonMutation,
  useUpdateLessonMutation,
} from "../../../redux/api/course.service";

export const AddVideoModal = ({
  open,
  onClose,
  lessonData = null,
  courseId,
}) => {
  const [isUpdateMode, setIsUpdateMode] = useState(false);

  const [addLesson, { isLoading: isAddingLesson }] = useAddLessonMutation();
  const [updateLesson, { isLoading: isUpdatingLesson }] =
    useUpdateLessonMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      description: "",
      link: "",
    },
  });

  useEffect(() => {
    if (lessonData) {
      setIsUpdateMode(true);
      reset({
        name: lessonData.name || "",
        description: lessonData.description || "",
        link: lessonData.link || "",
      });
    } else {
      setIsUpdateMode(false);
      reset({
        name: "",
        description: "",
        link: "",
      });
    }
  }, [lessonData, reset, open]);

  const onSubmit = async (data) => {
    try {
      if (isUpdateMode && lessonData?.id) {
        await updateLesson({
          id: lessonData.id,
          courseId,
          ...data,
        }).unwrap();
      } else {
        await addLesson({
          courseId,
          ...data,
        }).unwrap();
      }

      handleClose();
    } catch (error) {
      console.error("Ошибка при сохранении урока:", error);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      headerText={
        isUpdateMode ? "Редактировать видеоурок" : "Добавить видеоурок"
      }
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputWrapper>
          <Input
            placeholder="Введите название видеоурока"
            {...register("name", {
              required: "Название обязательно",
              minLength: {
                value: 3,
                message: "Название должно содержать минимум 3 символа",
              },
            })}
            error={errors.name?.message}
          />
        </InputWrapper>

        <InputWrapper>
          <Input
            placeholder="Введите описание видеурока"
            {...register("description", {
              required: "Описание обязательно",
              minLength: {
                value: 10,
                message: "Описание должно содержать минимум 10 символов",
              },
            })}
            error={errors.description?.message}
          />
        </InputWrapper>

        <InputWrapper>
          <Input
            placeholder="Вставьте ссылку на видеоурок"
            {...register("link", {
              required: "Ссылка обязательна",
              pattern: {
                value: /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.*$/,
                message: "Введите корректную ссылку на YouTube",
              },
            })}
            error={errors.link?.message}
          />
        </InputWrapper>

        <WrapperAction>
          <Button type="button" onClick={handleClose} variant="outlined">
            Отмена
          </Button>
          <Button type="submit" disabled={isAddingLesson || isUpdatingLesson}>
            {isUpdateMode ? "Сохранить" : "Добавить"}
          </Button>
        </WrapperAction>
      </form>
    </Modal>
  );
};

export const WrapperAction = styled("div")({
  display: "flex",
  justifyContent: "end",
  alignItems: "center",
  gap: "10px",
  marginTop: "20px",
});

export const InputWrapper = styled("div")({
  marginBottom: "16px",
});
