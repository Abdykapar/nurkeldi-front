import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { LoginUser } from "@/services/auth.service";

export interface AuthState {
  token: string | null;
  refresh: string | null;
  user: LoginUser | null;
}

const initialState: AuthState = {
  token: null,
  refresh: null,
  user: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ token: string; refresh: string }>) {
      state.token = action.payload.token;
      state.refresh = action.payload.refresh;
    },
    setUser(state, action: PayloadAction<LoginUser | null>) {
      state.user = action.payload;
    },
    clearAuth(state) {
      state.token = null;
      state.refresh = null;
      state.user = null;
    }
  }
});

export const { setCredentials, setUser, clearAuth } = authSlice.actions;
export default authSlice.reducer;
