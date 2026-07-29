"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "./index";
import { useAppDispatch } from "./hooks";
import { setCredentials, setUser, clearAuth } from "./authSlice";
import { getCurrentUser } from "@/services/auth.service";

function AuthInitializer() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const raw = localStorage.getItem("auth");
    if (!raw) {
      dispatch(clearAuth());
      return;
    }

    let token: string | undefined;
    let refresh: string | undefined;
    try {
      ({ token, refresh } = JSON.parse(raw));
    } catch {
      localStorage.removeItem("auth");
      dispatch(clearAuth());
      return;
    }
    if (!token || !refresh) {
      dispatch(clearAuth());
      return;
    }

    dispatch(setCredentials({ token, refresh }));

    getCurrentUser()
      .then((user) => dispatch(setUser(user)))
      .catch(() => {
        localStorage.removeItem("auth");
        localStorage.removeItem("user");
        dispatch(clearAuth());
      });
  }, [dispatch]);

  return null;
}

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthInitializer />
      {children}
    </Provider>
  );
}
