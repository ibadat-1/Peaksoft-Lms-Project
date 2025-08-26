import { useState } from "react";
import { Box, styled } from "@mui/material";
import { Icons } from "../../assets";

export const Select = ({ options, selectedOption, onSelect, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleIconClick = () => {
    setIsOpen((prev) => !prev);
  };

  const handleOptionClick = (option) => {
    onSelect(option);
    setIsOpen(false);
  };

  return (
    <SelectWrapper>
      <SelectContainer onClick={handleIconClick}>
        <SelectedValue>
          {selectedOption?.label ? selectedOption?.label : placeholder}
        </SelectedValue>
        <IconWrapper>
          <Icons.CheckMark />
        </IconWrapper>
      </SelectContainer>
      {isOpen && (
        <OptionList>
          {options.map((option, index) => (
            <Option key={index} onClick={() => handleOptionClick(option)}>
              <OptionText>{option.label}</OptionText>
            </Option>
          ))}
        </OptionList>
      )}
    </SelectWrapper>
  );
};

const SelectWrapper = styled(Box)({
  position: "relative",
  width: "100%",
});

const SelectContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  border: "1.5px solid #D4D4D4",
  padding: "10px 18px",
  cursor: "pointer",
  justifyContent: "space-between",
  borderRadius: "10px",
  width: "100%",
  fontSize: "16px",
  fontWeight: "400",
  color: "#8D949E",
});

const SelectedValue = styled(Box)({
  flex: 1,
  fontSize: "14px",
});

const IconWrapper = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  "& svg": {
    fontSize: "20px",
  },
});

const OptionList = styled(Box)({
  maxHeight: "200px",
  overflowY: "auto",
  backgroundColor: "#fff",
  borderRadius: "4px",
  position: "absolute",
  top: "100%",
  left: 0,
  zIndex: 1,
  marginTop: "8px",
  boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
  width: "100%",
  fontSize: "14px",
  border: "1px solid #ccc",
});

const Option = styled(Box)({
  padding: "8px 16px",
  cursor: "pointer",
  "&:hover": {
    backgroundColor: "#f0f0f0",
  },
});

const OptionText = styled(Box)({
  flex: 1,
});
