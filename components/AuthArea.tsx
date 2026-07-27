"use client";

import LoginIn from "./LoginIn";
import ProfileDropdown from "./ProfileDropdown";
import { useAppSelector } from "@/store/hooks";

export default function AuthArea() {
  const user = useAppSelector((state) => state.auth.user);

  return user ? <ProfileDropdown user={user} /> : <LoginIn />;
}
