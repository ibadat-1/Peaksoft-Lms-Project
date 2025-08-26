import { useForm } from "react-hook-form";
import { Modal } from "../UI/Modal";
import { Button } from "../UI/Button";
import Input from "../UI/input/Input";
import { Box, styled } from "@mui/material";
import { ButtonContainer } from "./ModalCourse";
import { useEffect } from "react";

export const ModalTeacher = ({
  open,
  onClose,
  onAddTeacher,
  teacherData,
  isEditing,
  onUpdateTeacher,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isDirty },
  } = useForm({
    mode: "onChange",
  });

  useEffect(() => {
    if (isEditing && teacherData) {
      const name = teacherData?.fullName.split(" ");
      console.log(name);
      setValue("username", name[0] || "");
      setValue("surname", name[1] || "");
      setValue("number", teacherData.phoneNumber || "");
      setValue("email", teacherData.email || "");
      setValue("specialization", teacherData.specialization || "");

      if (teacherData.password) {
        setValue("password", teacherData.password);
      }
    } else {
      reset();
    }
  }, [teacherData, isEditing, setValue, reset]);

  const onSubmit = (data) => {
    if (isEditing) {
      onUpdateTeacher(data);
    } else {
      onAddTeacher(data);
    }

    reset();
  };

  const closeClick = () => {
    onClose(false);
    reset();
  };

  return (
    <Modal
      open={open}
      headerText={isEditing ? "Редактирование учителя" : "Добавление учителя"}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <StyledInput>
          <Input
            type="text"
            name="username"
            placeholder="Имя"
            {...register("username", { required: "Имя обязательно" })}
          />
          {errors.username && <ErrorText>{errors.username.message}</ErrorText>}

          <Input
            type="text"
            placeholder="Фамилия"
            {...register("surname", { required: "Фамилия обязательна" })}
          />
          {errors.surname && <ErrorText>{errors.surname.message}</ErrorText>}

          <Input
            type="text"
            placeholder="+996_________"
            {...register("number", {
              required: "Номер телефона обязателен",
            })}
          />
          {errors.number && <ErrorText>{errors.number.message}</ErrorText>}

          <Input
            type="email"
            placeholder="Email"
            {...register("email", {
              required: "Email обязателен",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Неверный формат email",
              },
            })}
          />
          {errors.email && <ErrorText>{errors.email.message}</ErrorText>}

          <Input
            type="password"
            placeholder="Пароль"
            {...register("password", {
              required: !isEditing, // Пароль обязателен только при создании
              minLength: {
                value: 6,
                message: "Пароль должен быть не менее 6 символов",
              },
            })}
          />
          {errors.password && <ErrorText>{errors.password.message}</ErrorText>}
          {isEditing && (
            <small>Оставьте поле пустым, если не хотите менять пароль</small>
          )}

          <Input
            type="text"
            placeholder="Специализация"
            {...register("specialization", {
              required: "Специализация обязательна",
            })}
          />
          {errors.specialization && (
            <ErrorText>{errors.specialization.message}</ErrorText>
          )}
        </StyledInput>

        <ButtonContainer>
          <Button variant="outlined" onClick={closeClick}>
            Отмена
          </Button>
          <Button type="submit" disabled={!isDirty}>
            {isEditing ? "Сохранить" : "Добавить"}
          </Button>
        </ButtonContainer>
      </form>
    </Modal>
  );
};

const StyledInput = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
}));

const ErrorText = styled("p")(() => ({
  color: "red",
  fontSize: "12px",
  margin: "0",
}));
