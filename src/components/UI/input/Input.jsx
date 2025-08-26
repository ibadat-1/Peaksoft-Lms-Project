import React, { useState } from "react";
import { styled, TextField, InputAdornment, IconButton } from "@mui/material";
import { Icons } from "../../../assets";

const Input = React.forwardRef(
  (
    { label, type = "text", error = false, fullWidth = true, ...props },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
      setShowPassword((prev) => !prev);
    };

    return (
      <StyledInput
        label={label}
        type={type === "password" && showPassword ? "text" : type}
        error={error}
        fullWidth={fullWidth}
        variant="outlined"
        inputRef={ref}
        InputProps={{
          endAdornment: type === "password" && (
            <InputAdornment position="end">
              <IconButton
                onClick={togglePasswordVisibility}
                edge="end"
                style={{
                  cursor: "pointer",
                }}
              >
                {showPassword ? <Icons.EyesGod /> : <Icons.Eyes />}
              </IconButton>
            </InputAdornment>
          ),
        }}
        {...props}
      />
    );
  }
);

export default Input;

const StyledInput = styled(TextField)(({ error }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "10px",
    height: "42px",
    "& fieldset": {
      borderColor: error ? "red" : "inherit",
    },
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: error ? "red" : "#1976d2",
  },
}));
