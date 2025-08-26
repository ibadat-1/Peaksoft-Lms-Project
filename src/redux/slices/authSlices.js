import { createSlice } from "@reduxjs/toolkit";

const storedUser = JSON.parse(localStorage.getItem("user")) || {
  id: null,
  email: "",
  role: "GUEST",
  isAuthorized: false,
  token: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState: storedUser,
  reducers: {
    login: (state, action) => {
      state.isAuthorized = true;
      state.role = action.payload.role;
      state.id = action.payload.id;
      state.email = action.payload.email;
      state.token = action.payload.token;

      localStorage.setItem("user", JSON.stringify(state));
    },

    logout: (state) => {
      state.isAuthorized = false;
      state.role = "GUEST";
      state.name = "";
      state.email = "";
      state.token = null;

      localStorage.removeItem("user");
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
