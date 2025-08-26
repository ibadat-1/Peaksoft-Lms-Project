import { useSearchParams } from "react-router-dom";
import { Table } from "../../components/UI/Table";
import { useGetCoursesAllStudentsQuery } from "../../redux/api/student.service";
import { COURSES_STUDENTS_COLUMNS } from "../../utils";
import Breadcrumbs from "../../components/UI/BreadCrumbs";

export const CourseInnerStudents = ({ id }) => {
  const { data = [] } = useGetCoursesAllStudentsQuery(id);
  const [searchParams] = useSearchParams();

  return (
    <div>
      <Breadcrumbs
        path={[
          {
            title: "Группа",
            url: "/admin/groups",
          },
          {
            title: searchParams.get("name"),
            url: "#",
          },
        ]}
      />
      <Table data={data} columns={COURSES_STUDENTS_COLUMNS} />
    </div>
  );
};
