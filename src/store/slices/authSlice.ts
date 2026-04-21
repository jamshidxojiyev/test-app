import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { parseLocalStorage } from "../../utils";
import type { RootState } from "../store";

export interface AuthUser {
  email: string;
  password: string;
}

interface AuthState {
  user: AuthUser | null;
}

const initialState: AuthState = {
  user: parseLocalStorage<AuthUser>({ key: "user" }),
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSlice: (state, action: PayloadAction<AuthUser>) => {
      state.user = action.payload;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    logoutSlice: (state) => {
      state.user = null;
      localStorage.removeItem("user");
    },
  },
});

export const selectAuth = (state: RootState) => state.auth;
export const selectUser = (state: RootState) => state.auth.user;
export const { loginSlice, logoutSlice } = authSlice.actions;
export const authReducer = authSlice.reducer;
