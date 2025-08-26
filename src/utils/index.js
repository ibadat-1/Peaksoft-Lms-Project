import { Icons } from "../assets/index";
import image from "../assets/images/boy.png";
import imageInstructor from "../assets/images/prosessor.png";

export const menu = [
  {
    id: "1",
    value: "Gulnur",
    label: "Гулнур",
  },
];
export const dataTest = [
  {
    index: "1",
    question: "Какого типа данных нет в Java?",
    answerFirst: "int",
    answerSecond: "float",
    answerThree: "double",
    answerFour: "bubble",
    correct: "answerSecond",
  },
  {
    index: "2",
    question: "Какого типа данных нет в Java?",
    answerFirst: "int",
    answerSecond: "float",
    answerThree: "double",
    answerFour: "bubble",
    correct: "answerFour",
  },
];
export const dataTestSecond = [
  {
    index: "1",
    question: "Какого типа данных нет в Java?",
    point: "0 баллов из 1",
    answerFirst: "int",
    answerSecond: "float",
    answerThree: "double",
    answerFour: "bubble",
    correct: "answerSecond",
  },
  {
    index: "2",
    question: "Какого типа данных нет в Java?",
    point: "0 баллов из 1",

    answerFirst: "int",
    answerSecond: "float",
    answerThree: "double",
    answerFour: "bubble",
    correct: "answerFour",
  },
];
export const dataInstructorPart = [
  {
    id: "1",
    image: imageInstructor,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
  {
    id: "2",
    image: imageInstructor,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
  {
    id: "3",
    image: imageInstructor,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
  {
    id: "4",
    image: imageInstructor,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
  {
    id: "5",
    image: imageInstructor,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
  {
    id: "6",
    image: imageInstructor,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
  {
    id: "23",
    image: imageInstructor,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
  {
    id: "23",
    image: imageInstructor,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
];

export const dataStudent = [
  {
    id: "1",
    image: image,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
  {
    id: "2",
    image: image,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
  {
    id: "3",
    image: image,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
  {
    id: "4",
    image: image,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
  {
    id: "5",
    image: image,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
  {
    id: "6",
    image: image,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
  {
    id: "23",
    image: image,
    title: "Data Engineer",
    date: "2020-12-23",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare pretium placerat ut ...  ",
  },
];

export const ADMIN_SIDEBAR = [
  {
    icon: Icons.PeopleUsers,
    title: "Группы",
    id: "e1",
    url: "/admin/groups",
  },
  {
    icon: Icons.PC,
    title: "Курсы",
    id: "e2",
    url: "/admin/my-courses",
  },
  {
    icon: Icons.StudentThree,
    title: "Учителя",
    id: "e3",
    url: "/admin/teachers",
  },
  {
    icon: Icons.Students,
    title: "Студенты",
    id: "e4",
    url: "/admin/students",
  },
];

export const USER_SIDEBAR = [
  {
    icon: Icons.PC,
    title: "Мои курсы",
    id: "e5",
    url: "instructor",
  },
];

export const TEACHERS_COLUMNS = [
  {
    key: "id",
    header: "ID",
    editable: true,
  },
  {
    key: "fullName",
    header: "Имя Фамилия",
    editable: true,
  },
  {
    key: "specialization",
    header: "Специализация",
    editable: true,
  },
  {
    key: "phoneNumber",
    header: "Номер телефона",
    editable: true,
  },
  {
    key: "email",
    header: "E-mail",
    editable: true,
  },
  {
    key: "password",
    header: "Пароль",
    editable: true,
  },
];

export const STUDENTS_COLUMNS = [
  {
    key: "id",
    header: "ID",
    editable: true,
  },
  {
    key: "fullName",
    header: "Имя Фамилия",
    editable: true,
  },
  {
    key: "groupName",
    header: "Группа",
    editable: true,
  },
  {
    key: "studyFormat",
    header: "Формат обучения",
    editable: true,
  },
  {
    key: "phoneNumber",
    header: "Номер телефона",
    editable: true,
  },
  {
    key: "email",
    header: "E-mail",
    editable: true,
  },
  {
    key: "password",
    header: "Пароль",
    editable: true,
  },
];

export const GROUPS_COLUMNS = [
  {
    accessor: "id",
    Header: "ID",
  },
  {
    accessor: "fullName",
    Header: "Имя Фамилия",
  },
  {
    accessor: "group",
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
];

export const COURSES_STUDENTS_COLUMNS = [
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
];

export const dataaMterials = [
  {
    title: "Видеоурок",
  },
  {
    title: "Презентация",
  },
  {
    title: "Задание",
  },
  {
    title: "Ссылка",
  },
  {
    title: "Тест",
  },
];
