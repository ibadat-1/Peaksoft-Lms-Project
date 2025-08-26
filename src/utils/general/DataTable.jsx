import { Icons } from "../../assets";
import { useDeleteStudentByCouseMutation } from "../../redux/api/course.service";

export const ColumnsTabledata = [
  {
    Header: "N",
    accessor: "id",
  },
  {
    Header: "Имя Фамилия",
    accessor: "fullName",
  },
  {
    Header: "Группа",
    accessor: "groupName",
  },
  {
    Header: "Формат обучения",
    accessor: "studyFormat",
  },
  {
    Header: "Номер телефона",
    accessor: "phoneNumber",
  },
  {
    Header: "E-mail",
    accessor: "email",
  },
  {
    Header: "Пароль",
    accessor: "password",
  },
  {
    Header: "Удалить",
    accessor: "delete",
    Cell: ({ row }) => {
      const [deleteStudentByCouse] = useDeleteStudentByCouseMutation();

      const student = row.original;

      const handleDelete = () => {
        deleteStudentByCouse(student.id);
      };

      return (
        <button
          onClick={handleDelete}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
          }}
          title="Удалить"
        >
          <Icons.Delete />
        </button>
      );
    },
  },
];
