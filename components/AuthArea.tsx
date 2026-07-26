"use client";

import { useEffect, useState } from "react";
import LoginIn from "./LoginIn";
import ProfileDropdown from "./ProfileDropdown";
import { getCurrentUser, LoginUser } from "@/services/auth.service";

export const AUTH_CHANGED_EVENT = "auth-changed";

export default function AuthArea() {
  const [user, setUser] = useState<LoginUser | null>(null);

  useEffect(() => {
    async function checkAuth() {
      if (!localStorage.getItem("auth")) {
        setUser(null);
        return;
      }
      try {
        setUser(await getCurrentUser());
      } catch {
        setUser(null);
      }
    }

    checkAuth();
    window.addEventListener(AUTH_CHANGED_EVENT, checkAuth);
    return () => window.removeEventListener(AUTH_CHANGED_EVENT, checkAuth);
  }, []);

  return user ? <ProfileDropdown user={user} onLogout={() => setUser(null)} /> : <LoginIn />;
}
