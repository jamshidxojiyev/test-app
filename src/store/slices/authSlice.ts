import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { parseLocalStorage } from "../../utils";
import type { AuthSession, AuthUser } from "../../interfaces";
import type { RootState } from "../store";
import { TOKEN_STORAGE_KEY } from "../api/baseApi";

const USER_STORAGE_KEY = "user";

interface AuthState {
  token: string | null;
  user: AuthUser | null;
}

const initialState: AuthState = {
  token: localStorage.getItem(TOKEN_STORAGE_KEY),
  user: parseLocalStorage<AuthUser>({ key: USER_STORAGE_KEY }),
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<AuthSession>) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem(TOKEN_STORAGE_KEY, action.payload.token);
      localStorage.setItem(
        USER_STORAGE_KEY,
        JSON.stringify(action.payload.user),
      );
    },
    logoutSlice: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(USER_STORAGE_KEY);
    },
  },
});

export const selectAuth = (state: RootState) => state.auth;
export const selectUser = (state: RootState) => state.auth.user;
export const selectToken = (state: RootState) => state.auth.token;

export const { setCredentials, logoutSlice } = authSlice.actions;
export const authReducer = authSlice.reducer;
