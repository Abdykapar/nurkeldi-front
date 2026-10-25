"use client";

import LoginIn from "./LoginIn";
import ProfileDropdown from "./ProfileDropdown";
import NotificationsDropdown from "./NotificationsDropdown";
import { useAppSelector } from "@/store/hooks";

export default function AuthArea() {
  const user = useAppSelector((state) => state.auth.user);

  if (!user) return <LoginIn />;

  return (
    <div className="flex items-center gap-3 md:gap-6">
      <NotificationsDropdown />
      <ProfileDropdown user={user} />
    </div>
  );
}
