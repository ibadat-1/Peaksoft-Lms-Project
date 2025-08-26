import { useForm } from "react-hook-form";
import { Button } from "../../../components/UI/Button";
import Input from "../../../components/UI/input/Input";
import { Modal } from "../../../components/UI/Modal";
import { InputWrapper, WrapperAction } from "./AddVideoModal";
import {
  useAddLessonMutation,
  useUpdateLessonMutation,
} from "../../../redux/api/course.service";
import { useEffect } from "react";

export const AddLessonModal = ({ open, onClose, courseId, lessonData }) => {
  const isEditMode = Boolean(lessonData);

  const [addLesson, { isLoading: isAddLoading }] = useAddLessonMutation();
  const [updateLesson, { isLoading: isUpdateLoading }] =
    useUpdateLessonMutation();

  const isLoading = isAddLoading || isUpdateLoading;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: lessonData?.lessonName || "",
    },
  });

  const onSubmit = async (data) => {
    try {
      if (isEditMode) {
        await updateLesson({
          courseId: lessonData?.lessonId,
          lessonName: { lessonName: data.name },
        }).unwrap();
      } else {
        await addLesson({
          courseId,
          lessonName: { lessonName: data.name },
        }).unwrap();
      }

      handleClose();
    } catch (error) {
      console.error("Ошибка при сохранении урока:", error);
    }
  };

  useEffect(() => {
    if (lessonData) {
      reset({ name: lessonData.lessonName });
    } else {
      reset({ name: "" });
    }
  }, [lessonData, reset]);

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      onClose={handleClose}
      open={open}
      headerText={isEditMode ? "Редактировать урок" : "Добавить урок"}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <InputWrapper>
          <Input
            placeholder="Название урока"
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
        <WrapperAction>
          <Button type="button" onClick={handleClose} variant="outlined">
            Отмена
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isEditMode ? "Сохранить" : "Добавить"}
          </Button>
        </WrapperAction>
      </form>
    </Modal>
  );
};
