import { styled } from "@mui/material";
import { Button } from "../../components/UI/Button";
import Input from "../../components/UI/input/Input";
import { useState } from "react";
import { useSendEmailMutation } from "../../redux/api/auth.service";
import { useDispatch } from "react-redux";

export const FotgotPassword = ({ setModal }) => {
  const [value, setValue] = useState("");
  const [sendEmail] = useSendEmailMutation();
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      emailAddress: value,
      link: "http://localhost:5173/create-password",
    };
    console.log(data);

    dispatch(sendEmail(data));
    setModal(false);
  };

  return (
    <StyledBox onClick={() => setModal(false)}>
      <StyledContainer onSubmit={handleSubmit}>
        <StyledText>
          <p style={{ color: "grey" }}>
            Вам будет отправлена ссылка для сброса пароля
          </p>
        </StyledText>
        <StyledWrapper>
          <StyledInput
            placeholder={"Введите ваш Email"}
            type="email"
            onChange={(event) => setValue(event.target.value)}
            value={value}
            sx={{ marginTop: "10px" }}
          />
          <div>
            <StyledButton type="submit">Отправить</StyledButton>
          </div>
        </StyledWrapper>
      </StyledContainer>
    </StyledBox>
  );
};
const StyledBox = styled("div")({
  alignItems: "center",
  justifyContent: "center",
});
const StyledText = styled("div")({});

const StyledWrapper = styled("div")({
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  gap: "20px",
});

const StyledButton = styled(Button)({
  width: "483px",
  borderRadius: "8px",
});
const StyledInput = styled(Input)({
  paddingTop: "5px",
  width: "491px",
});
const StyledContainer = styled("form")({
  borderRadius: "10px",
});
