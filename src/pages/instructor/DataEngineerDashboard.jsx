import { useState } from "react";

import { styled, Tooltip } from "@mui/material";
import { Icons } from "../../assets";
import Breadcrumbs from "../../components/UI/BreadCrumbs";
import Input from "../../components/UI/input/Input";
import { Button } from "../../components/UI/Button";
import { WrapperAction } from "./Modal/AddVideoModal";

const DataEngineerDashboard = () => {
  const paths = [
    { title: "Курсы", url: "/" },
    { title: "Data Engineer", url: "/" },
    { title: "Студенты", url: "#" },
  ];

  const [taskTitle, setTaskTitle] = useState("");
  const [name, setName] = useState("");
  const [fileName, setFileName] = useState("Название файла.формат");
  const [linkName, setLinkName] = useState("Название ссылки");
  const [codeFragment, setCodeFragment] = useState("");

  const handleSave = () => {
    console.log({
      taskTitle,
      name,
      fileName,
      linkName,
      codeFragment,
    });
  };

  return (
    <div>
      <Breadcrumbs path={paths} />

      <Form>
        <Title>Создать задание</Title>
        <FirstBlock>
          <Input
            placeholder="Название задания"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
          />

          <Input placeholder="Название задания" />

          <div className="wrapper_icon">
            <Icons.AddText />
            <Icons.FileAdd />
            <Icons.VideoTutorial />
            <Icons.Link />
            <Icons.FragmentCode />
          </div>
        </FirstBlock>
        <SecondWrapper>
          <div className="icon_first">
            <Tooltip title="Заголовок" placement="top-start">
              <IconContainer>
                <Icons.TitleIcon />
              </IconContainer>
            </Tooltip>

            <Tooltip title="Курсивный" placement="top-start">
              <IconContainer>
                <Icons.Italics />
              </IconContainer>
            </Tooltip>
            <Tooltip title="Подчеркнутый" placement="top-start">
              <IconContainer>
                <Icons.CrossOutText />
              </IconContainer>
            </Tooltip>
            <Tooltip title="Жирный" placement="top-start">
              <IconContainer>
                <Icons.BoldText />
              </IconContainer>
            </Tooltip>
            <Tooltip title="Маркерованый" placement="top-start">
              <IconContainer>
                <Icons.ListPoint />
              </IconContainer>
            </Tooltip>
            <Tooltip title="Нумерованый" placement="top-start">
              <IconContainer>
                <Icons.ListNumber />
              </IconContainer>
            </Tooltip>
          </div>
          <div className="wrapper_input">
            <Icons.AddText />
            <Input
              placeholder="Имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="icon_second top">
            <Icons.AddBlack />
            <p>{fileName}</p>
            <Input placeholder="Имя" />
          </div>
          <div className="icon_second top">
            <Icons.AddBlack />
            <p>Название файла.формат</p>
            <Icons.Cancel />
          </div>
          <div className="icon_second">
            <Icons.Link />
            <p>{linkName}</p>
            <p>Название ссылки</p>
            <Icons.Cancel />
          </div>

          <div className="wrapper_image">
            <img
              src="https://platinumlist.net/guide/wp-content/uploads/2023/03/8359_img_worlds_of_adventure-big1613913137.jpg-1024x683.webp"
              alt="Adventure"
            />
            <div className="delete">Удалить</div>
          </div>
          <div className="icon_first top">
            <Icons.FragmentCode />

            <Input
              value={codeFragment}
              onChange={(e) => setCodeFragment(e.target.value)}
            />

            <Input />
          </div>
        </SecondWrapper>

        <WrapperAction>
          <Button variant="outlined">Отмена</Button>

          <Button onClick={handleSave}>Сохранить</Button>

          <Button>Сохранить</Button>
        </WrapperAction>
      </Form>
    </div>
  );
};

export default DataEngineerDashboard;

const Form = styled("form")({
  borderRadius: "10px",
  background: "#FBFBFB",
  border: "1px solid #D4D4D4",
  padding: "20px",
  svg: {
    cursor: "pointer",
  },
});

const Title = styled("h2")({
  fontSize: "18px",
  fontWeight: "600",
  color: "#1F6ED4",
  marginBottom: "20px",
});

const FirstBlock = styled("div")({
  display: "flex",
  gap: "19px",
  "& .wrapper_icon": {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },
  marginBottom: "23px",
});

const SecondWrapper = styled("article")({
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  "& .icon_first": {
    display: "flex",
    alignItems: "center",
    gap: "25px",
  },
  "& .icon_second": {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    "& p": {
      color: "#3772FF",
      textDecoration: "underline",
    },
  },
  "& .wrapper_input": {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  "& .wrapper_image": {
    position: "relative",
    width: "792px",
    height: "464px",
    img: {
      borderRadius: "10px",
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
    ".delete": {
      background: "#C91E1E",
      width: "125px",
      height: "42px",
      borderRadius: "8px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#FFFFFF",
      fontSize: "18px",
      fontWeight: "600",
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      cursor: "pointer",
    },
  },

  "& .top": {
    marginTop: "20px",
  },
});

const IconContainer = styled("div")({
  width: "34px",
  height: "28px",
  borderRadius: "6px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",

  ":hover": {
    background: "#D4D4D4",
  },
});
