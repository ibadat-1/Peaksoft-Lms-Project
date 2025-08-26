import React from "react";
import { useGetAllInstructorFromCoursesQuery } from "../../redux/api/courses.admin.service";
import { Table } from "../../components/UI/Table";
import { COURSES_TEACHERS_COLUMNS } from "../../utils/general/Teachers_Columns";

const CourseInnerPageTeachers = ({ id }) => {
  const { data = [] } = useGetAllInstructorFromCoursesQuery(id);
  console.log(data);

  return (
    <div>
      <Table data={data} columns={COURSES_TEACHERS_COLUMNS} />
    </div>
  );
};

export default CourseInnerPageTeachers;
