import { useEffect, useState } from "react";
import { ModalGroup } from "../../components/admin/ModalGroup";
import { Button } from "../../components/UI/Button";
import { Card } from "../../components/UI/Card";
import { styled } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { PATHS } from "../../utils/constants/paths";
import {
  useDeleteGroupMutation,
  useGetGroupQuery,
  usePostGroupMutation,
  useUpdateGroupMutation,
} from "../../redux/api/group.service";
import { Modal } from "../../components/UI/Modal";
import { usePosts3File } from "../../hooks/usePosts3File";
import toast from "react-hot-toast";

const GroupsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data = [] } = useGetGroupQuery();

  const [postGroup] = usePostGroupMutation();
  const [updateGroup] = useUpdateGroupMutation();
  const [deleteGroup] = useDeleteGroupMutation();
  const { posts3File } = usePosts3File();

  const [deleted, setDeleted] = useState(false);
  const [groupData, setGroupData] = useState(null);
  const [update, setUpdate] = useState(false);
  const [id, setId] = useState(null);

  const navigate = useNavigate();

  const handleCreateGroup = async (newGroup) => {
    let imageUrl;

    if (newGroup?.image && newGroup?.image?.path) {
      imageUrl = await posts3File(newGroup.image);
    } else {
      imageUrl = newGroup.image;
    }

    setIsModalOpen(false);

    try {
      if (update) {
        await updateGroup({
          id,
          data: { ...newGroup, image: imageUrl },
        }).unwrap();
        toast.success("Группа успешно обновлено!");
      } else {
        await postGroup({ ...newGroup, image: imageUrl }).unwrap();
        toast.success("Группа успешно добавлено!");
      }
    } catch (error) {
      toast.error(error);
    }
  };
  const selectHandler = (value, id) => {
    if (value === "redactor") {
      setUpdate(true);
      setIsModalOpen(true);
    } else {
      setDeleted(true);
    }
    setId(id);
  };

  const handleNavigate = (id, title) => {
    navigate(PATHS.ADMIN.GROUPS + `/${id}?name=${title}`);
  };

  useEffect(() => {
    setGroupData(data?.find((item) => item.id === id));
  }, [id]);

  return (
    <StyleContainer>
      <StyledButton>
        <Button variant="cancellation" onClick={() => setIsModalOpen(true)}>
          <span style={{ fontSize: "24px", fontWeight: "350" }}>+</span> Создать
          группу
        </Button>
      </StyledButton>
      <ModalGroup
        title={update ? "Изменение группы" : "Создание  группы"}
        open={isModalOpen}
        groupData={groupData}
        setOpen={() => {
          setIsModalOpen(false);
          setGroupData(null);
          setId(null);
        }}
        onCreateGroup={handleCreateGroup}
      />
      <StyledCard>
        {data?.map((item) => (
          <Card
            key={item.id}
            image={item.image}
            title={item.groupName}
            date={item.dateOfGraduate}
            onNavigate={() => handleNavigate(item.id, item.groupName)}
            id={item.id}
            onMeatBallsClick={selectHandler}
            description={item.description}
            meatballs={[
              { label: "Редактировать", value: "redactor" },
              { label: "Удалить", value: "delete" },
            ]}
          />
        ))}
      </StyledCard>

      <Modal open={deleted} headerText="Вы точно хотите удалит?">
        <Container>
          <Button variant="outlined" onClick={() => setDeleted(false)}>
            нет
          </Button>
          <Button
            onClick={() => {
              deleteGroup(id);
              setDeleted(false);
            }}
          >
            Да
          </Button>
        </Container>
      </Modal>
    </StyleContainer>
  );
};

export default GroupsPage;

const StyledCard = styled("div")({
  display: "flex",
  flexWrap: "wrap",
  gap: "24px",
  marginTop: "24px",
  paddingRight: "40px",
});

const StyledButton = styled("div")({
  display: "flex",
  justifyContent: "flex-end",
  paddingRight: "40px",
  button: {
    width: "177px",
    display: "flex",
    alignItems: "center",
    flexWrap: "nowrap",
    textWrap: "nowrap",
    gap: "6px",
  },
});

const StyleContainer = styled("div")({});
export const Container = styled("div")({
  display: "flex",
  justifyContent: "center",
  padding: "30px 0",
  gap: "30px",
  button: {
    width: "150px",
  },
  "& button:last-of-type": {
    background: "red",
  },
});
