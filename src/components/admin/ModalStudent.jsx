import React, { useState, useEffect } from "react";
import { Modal } from "../UI/Modal";
import { Button } from "../UI/Button";
import Input from "../UI/input/Input";
import { Box, styled } from "@mui/material";
import { Select } from "../UI/Select";
import { useForm } from "react-hook-form";

import { useGetGroupQuery } from "../../redux/api/group.service";
import {
  useAddStudentMutation,
  useUpdateStudentMutation,
} from "../../redux/api/student.service";
import toast from "react-hot-toast";

export const ModalStudent = ({ open, onClose, studentToEdit, isEditing }) => {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const [selectedOptionGroup, setSelectedOptionGroup] = useState({});
  const [selectedOptionFormat, setSelectedOptionFormat] = useState({});
  const [addStudent] = useAddStudentMutation();
  const [updateStudent] = useUpdateStudentMutation();

  const { data: groups } = useGetGroupQuery();

  const transformedGroup = groups?.reduce((acc, item) => {
    return [...acc, { value: item.id, label: item.groupName }];
  }, []);

  const options = [
    { label: "Онлайн", value: "ONLINE" },
    { label: "Оффлайн", value: "OFFLINE" },
    { label: "Все", value: "all" },
  ];

  useEffect(() => {
    if (isEditing && studentToEdit) {
      const name = studentToEdit?.fullName.split(" ");

      setValue("name", name[0]);
      setValue("fullName", name[1]);
      setValue("number", studentToEdit.phoneNumber);
      setValue("email", studentToEdit.email);

      if (studentToEdit.groupId) {
        const groupOption = transformedGroup?.find(
          (group) => group.value === studentToEdit.id
        );
        if (groupOption) {
          setSelectedOptionGroup(groupOption);
          setValue("group", studentToEdit.studyFormat);
        }
      }

      const formatOption = options.find(
        (opt) => opt.value === studentToEdit.studyFormat
      );
      if (formatOption) {
        setSelectedOptionFormat(formatOption);
        setValue("studyFormat", formatOption.value);
      }
    }
  }, [studentToEdit]);

  useEffect(() => {
    if (!open) {
      reset();
      setSelectedOptionGroup({});
      setSelectedOptionFormat({});
    }
  }, [open, reset]);

  const handleSelectGroupChange = (option) => {
    setSelectedOptionGroup(option);
    setValue("group", option.value);
  };

  const handleSelectFormatChange = (option) => {
    setSelectedOptionFormat(option);
    setValue("studyFormat", option.value);
  };

  const onSubmit = (data) => {
    if (isEditing) {
      updateStudent({
        id: studentToEdit.id,
        data: {
          firstName: data.name,
          lastName: data.fullName,
          email: data.email,
          phoneNumber: data.number,
          studyFormat: data.studyFormat,
          groupId: data.group,
        },
      });
      toast.success("Студент успешно изменен!");
    } else {
      addStudent({
        id: data.group,
        data: {
          firstName: data.name,
          lastName: data.fullName,
          email: data.email,
          phoneNumber: data.number,
          studyFormat: data.studyFormat,
        },
      });
      toast.success("Студент успешно добавлен!");
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      headerText={isEditing ? "Редактирование студента" : "Добавление студента"}
      onClose={onClose}
    >
      <StyledForm onSubmit={handleSubmit(onSubmit)}>
        <Input
          type="text"
          placeholder="Имя"
          {...register("name", { required: "Имя обязательно" })}
        />
        {errors.name && <ErrorText>{errors.name.message}</ErrorText>}

        <Input
          type="text"
          placeholder="Фамилия"
          {...register("fullName", { required: "Фамилия обязательна" })}
        />
        {errors.fullName && <ErrorText>{errors.fullName.message}</ErrorText>}

        <Input
          type="text"
          placeholder="+996 ___ __ __ __"
          {...register("number", { required: "Номер телефона обязателен" })}
        />
        {errors.number && <ErrorText>{errors.number.message}</ErrorText>}

        <Input
          type="text"
          placeholder="Email"
          {...register("email", {
            required: "Email обязателен",
            pattern: { value: /\S+@\S+\.\S+/, message: "Некорректный email" },
          })}
        />
        {errors.email && <ErrorText>{errors.email.message}</ErrorText>}

        <Select
          options={transformedGroup}
          selectedOption={selectedOptionGroup}
          onSelect={handleSelectGroupChange}
          placeholder="Группа"
        />
        <Select
          options={options}
          selectedOption={selectedOptionFormat}
          onSelect={handleSelectFormatChange}
          placeholder="Формат обучения"
        />

        <ButtonContainer>
          <Button variant="outlined" onClick={onClose}>
            Отмена
          </Button>
          <Button type="submit">{isEditing ? "Сохранить" : "Добавить"}</Button>
        </ButtonContainer>
      </StyledForm>
    </Modal>
  );
};

const StyledForm = styled("form")(() => ({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  padding: "0 10px",
}));

const ButtonContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
  gap: theme.spacing(1.25),
  width: "100%",
  alignItems: "center",
  height: "50px",
  "& button:first-of-type": {
    width: "103px",
  },
  "& button:last-child": {
    width: "117px",
  },
}));

const ErrorText = styled("span")(() => ({
  color: "red",
  fontSize: "12px",
  marginTop: "-5px",
}));
