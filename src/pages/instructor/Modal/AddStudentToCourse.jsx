import { useState } from "react";
import { Button } from "../../../components/UI/Button";
import { Modal } from "../../../components/UI/Modal";
import { Select } from "../../../components/UI/Select";
import { WrapperAction } from "./AddVideoModal";
import { useGetGroupByCourseQuery } from "../../../redux/api/course.service";

export const AddStudentToCourse = ({ open, onClose, id }) => {
  const [selectedValue, setSelectValue] = useState({});
  return (
    <Modal open={open} onClose={onClose}>
      <Select placeholder="Группа" options />
      <WrapperAction>
        <Button
          variant="cenceled"
          onClick={onClose}
          onSelect={setSelectValue}
          options={[]}
          selectedOption={selectedValue}
        >
          Отмена
        </Button>
        <Button>Добавить</Button>
      </WrapperAction>
    </Modal>
  );
};
