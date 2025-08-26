import { useParams, useSearchParams } from "react-router-dom";
import { Table } from "../../components/UI/Table";
import { CourseInnerStudents } from "./CourseInnerStudents";
import CourseInnerPageTeachers from "./CourseInnerPageTeachers";
import Breadcrumbs from "../../components/UI/BreadCrumbs";

const columns = [
  {
    Header: "ID",
    accessor: "id",
  },
  {
    Header: "Имя Фамилия",
    accessor: "name",
  },
  {
    Header: "Группа",
    accessor: "group",
  },
  {
    Header: "Формат",
    accessor: "format",
  },
  {
    Header: "Номер телефона",
    accessor: "phone",
  },
  {
    Header: "E-mail",
    accessor: "email",
  },
];

const data = [
  {
    id: 1,
    name: "Anna Karimova",
    group: "JS-15-22",
    format: "Онлайн",
    phone: "0777114676",
    email: "John@gmail.com",
  },
  {
    id: 2,
    name: "Anna Karimova",
    group: "JS-15-22",
    format: "Онлайн",
    phone: "0777114676",
    email: "John@gmail.com",
  },
  {
    id: 3,
    name: "Anna Karimova",
    group: "JS-15-22",
    format: "Онлайн",
    phone: "0777114676",
    email: "John@gmail.com",
  },
  {
    id: 4,
    name: "Anna Karimova",
    group: "JS-15-22",
    format: "Онлайн",
    phone: "0777114676",
    email: "John@gmail.com",
  },
];

export const CourseInnerPage = () => {
  const { courseId } = useParams();
  const [searchParams] = useSearchParams();

  const active = searchParams.get("role");

  return (
    <div>
      <Breadcrumbs
        path={[
          {
            title: "Курсы",
            url: "/admin/my-courses",
          },
          {
            title: searchParams.get("name"),
            url: "#",
          },
          {
            title: active === "teacher" ? "Учителя" : "Студенты",
            url: "#",
          },
        ]}
      />
      {active === "student" ? (
        <CourseInnerStudents id={courseId} />
      ) : (
        <CourseInnerPageTeachers id={courseId} />
      )}
    </div>
  );
};
