import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { LoginUser } from "@/services/auth.service";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export interface AuthState {
  token: string | null;
  refresh: string | null;
  user: LoginUser | null;
  // "loading" until StoreProvider's rehydration effect resolves one way or the
  // other - lets route guards tell "still checking" apart from "logged out".
  status: AuthStatus;
}

const initialState: AuthState = {
  token: null,
  refresh: null,
  user: null,
  status: "loading"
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
      state.status = action.payload ? "authenticated" : "unauthenticated";
    },
    clearAuth(state) {
      state.token = null;
      state.refresh = null;
      state.user = null;
      state.status = "unauthenticated";
    }
  }
});

export const { setCredentials, setUser, clearAuth } = authSlice.actions;
export default authSlice.reducer;
