import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useEffect, useState } from "react";
import { Box, Modal, styled, Tab } from "@mui/material";
import { Icons } from "../assets";
import { Button } from "../components/UI/Button";
import { logout } from "../redux/slices/authSlices";
import { useDispatch } from "react-redux";
import { useLocation, useSearchParams } from "react-router-dom";

export const Header = ({ userName, secondTabs = [] }) => {
  const [value, setValue] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const [active, setActive] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { pathname } = useLocation();

  const role = searchParams.get("role");

  useEffect(() => {
    if (role === "teacher" || role === "materials") {
      setValue(0);
    } else {
      setValue(1);
    }
  }, [role]);

  const handleChange = (event, newValue) => {
    setValue(newValue);

    if (newValue === 0) {
      searchParams.set("role", "teacher");
      setSearchParams(searchParams);
    } else if (newValue === 1) {
      searchParams.set("role", "student");
      setSearchParams(searchParams);
    }
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          borderBottom: "1px solid #C4C4C4",
        }}
      >
        <StyledBox>
          <Tabs value={value} onChange={handleChange} sx={{ display: "flex" }}>
            {pathname.includes("my-courses/") && <StyledTab label="Учителя" />}
            {pathname.includes("my-courses/") && <StyledTab label="Студенты" />}

            {secondTabs?.includes("Материалы") && (
              <StyledTab label="Материалы" />
            )}
            {secondTabs?.includes("Студенты") && <StyledTab label="Студенты" />}
          </Tabs>
        </StyledBox>
        <Box
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <Icons.Profile />
          <div>
            {userName || "Инструктор"}
            <IconButton onClick={handleMenuOpen} sx={{ padding: "3" }}>
              <Icons.CheckMark />
            </IconButton>
          </div>
          <StyledMenu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={() => setActive(!active)}>
              <Icons.Leave /> Выйти
            </MenuItem>
          </StyledMenu>
        </Box>
      </Toolbar>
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
    </AppBar>
  );
};

const StyledMenu = styled(Menu)({
  "& .MuiPaper-root": {
    borderRadius: "10px",
    width: "213px",
    color: "#3772FF",
  },
  "& .MuiList-root": {
    padding: "0",
  },
  "& .MuiMenuItem-root": {
    height: "56px",
    display: "flex",
    gap: "10px",
    paddingLeft: "20px",
  },
});

const StyledTab = styled(Tab)({
  padding: "0 27px",
  height: "74px",
  color: "#000000",
  fontWeight: "600",
  fontSize: "16px",
  fontFamily: "Open Sans",
  display: "flex",
  justifyContent: "center",
  "& .MuiButtonBase-root": {
    padding: "0",
  },
});

const StyledBox = styled(Box)(() => ({
  display: "flex",
  justifyContent: "center",
  paddingLeft: "250px",
  flexGrow: "1",
}));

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
