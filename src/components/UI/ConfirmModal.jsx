import { Container } from "../../pages/admin/GroupsPage";
import { Button } from "./Button";
import { Modal } from "./Modal";

export const ConfirmModal = ({ open, onClose, onDelete }) => {
  return (
    <Modal open={open} onClose={onClose} headerText="Вы точно хотите удалить?">
      <Container>
        <Button variant="outlined" onClick={onClose}>
          Нет
        </Button>
        <Button onClick={onDelete}>Да</Button>
      </Container>
    </Modal>
  );
};
