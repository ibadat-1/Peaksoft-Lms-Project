import { useParams } from "react-router-dom";
import { Icons } from "../../assets";
import { useDeleteInstructorFormCourseMutation } from "../../redux/api/courses.admin.service";

export const COURSES_TEACHERS_COLUMNS = [
  {
    accessor: "id",
    Header: "ID",
  },
  {
    accessor: "fullName",
    Header: "Имя Фамилия",
  },
  {
    accessor: "groupName",
    Header: "Группа",
  },
  {
    accessor: "studyFormat",
    Header: "Формат обучения",
  },
  {
    accessor: "phoneNumber",
    Header: "Номер телефона",
  },
  {
    accessor: "email",
    Header: "E-mail",
  },
  {
    accessor: "action",
    Header: "Действия",
    Cell: ({ row }) => {
      const { courseId } = useParams();

      const [deleteInstructorFormCourse] =
        useDeleteInstructorFormCourseMutation();
      const teacher = row.original;
      console.log(teacher);

      const handleDelete = () => {
        deleteInstructorFormCourse({
          courseId: courseId,
          instructorId: teacher.id,
        });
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
