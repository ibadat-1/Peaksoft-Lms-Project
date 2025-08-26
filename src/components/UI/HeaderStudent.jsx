import { useState } from "react";
import { Icons } from "../../assets";
import { Modal, styled } from "@mui/material";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/slices/authSlices";
import { Button } from "./Button";

export const HeaderStudent = () => {
  const [anchorEl, setAnchorEl] = useState(false);
  const [active, setActive] = useState(false);
  const dispatch = useDispatch();

  const handleMenuOpen = () => {
    setAnchorEl(!anchorEl);
  };

  return (
    <StyledHeader>
      <StyledUserBox>
        <Icons.Bell />
        <Icons.Profile />
        <div
          onClick={handleMenuOpen}
          style={{ display: "flex", alignItems: "center", gap: "5px" }}
        >
          Инструктор
          <StyledIconBtn>
            <Icons.CheckMark />
          </StyledIconBtn>
        </div>
        {anchorEl && (
          <StyledMenu>
            <StyledMenuItem onClick={() => setActive(!active)}>
              <Icons.Leave /> Выйти
            </StyledMenuItem>
          </StyledMenu>
        )}
      </StyledUserBox>

      <StyledModal open={active} onClose={() => setActive(!active)}>
        <WrapperAction>
          <h1>Вы точно хотите выйти?</h1>
          <div>
            <Button
              variant="cancellation"
              onClick={() => {
                setAnchorEl(!anchorEl);
                setActive(!active);
              }}
            >
              Отмена
            </Button>
            <Button variant="warning" onClick={() => dispatch(logout())}>
              Выйти
            </Button>
          </div>
        </WrapperAction>
      </StyledModal>
    </StyledHeader>
  );
};
const StyledHeader = styled("header")({
  backgroundColor: "#EFF0F4",
  height: "11vh",
  display: "flex",
  alignItems: "center",
  gap: "14px",
  justifyContent: "end",
  paddingRight: "30px",
  borderBottom: "1px solid #C4C4C4",
});
const StyledUserBox = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: "25px",
  justifyContent: "end",
  textAlign: "center",
});

const StyledIconBtn = styled("button")({
  paddingTop: "8px",
  border: "none",
  background: "transparent",
  cursor: "pointer",
});
const StyledMenu = styled("div")({
  position: "absolute",
  top: "50px",
  right: "10px",
  borderRadius: "10px",
  backgroundColor: "white",
  border: "1px solid #ddd",
  boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.1)",
  width: "213px",
  color: "#3772FF",
});
const StyledMenuItem = styled("div")({
  padding: "15px",
  display: "flex",
  alignItems: "center",
  gap: "10px",
  cursor: "pointer",
});

const WrapperAction = styled("div")({
  display: "flex",
  justifyContent: "space-between",
  flexDirection: "column",
  alignItems: "center",
  background: "white",
  padding: "20px 40px",
  borderRadius: "10px",

  h1: {
    fontSize: "24px",
    marginBottom: "15px",
  },

  div: {
    display: "flex",
    alignItems: "center",
    gap: "40px",
  },
});

const StyledModal = styled(Modal)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});
