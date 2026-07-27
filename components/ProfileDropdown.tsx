"use client";

import { useState, useRef, useEffect } from "react";
import ProfileIcon from "./icons/ProfileIcon";
import { useTranslation } from "react-i18next";
import { logout, LoginUser } from "@/services/auth.service";
import { useAppDispatch } from "@/store/hooks";
import { clearAuth } from "@/store/authSlice";

export default function ProfileDropdown({ user }: { user: LoginUser }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const handleLogout = async () => {
    setOpen(false);
    try {
      await logout();
    } catch {
      /* ignore - clear local session regardless */
    }
    localStorage.removeItem("auth");
    localStorage.removeItem("user");
    dispatch(clearAuth());
  };

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((v) => !v)} className="flex items-center gap-2 cursor-pointer">
        <ProfileIcon />
        <span className="hidden md:inline text-white text-sm">{user.first_name}</span>
        <svg
          width={16}
          height={16}
          viewBox="0 0 24 24"
          fill="none"
          className={`text-white transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-36 bg-white rounded-xl shadow-lg py-1 z-50">
          <a
            href="/profile"
            className="block px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 rounded-xl"
            onClick={() => setOpen(false)}
          >
            {t("room")}
          </a>
          <button
            className="w-full text-left px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 rounded-xl"
            onClick={handleLogout}
          >
            {t("logout")}
          </button>
        </div>
      )}
    </div>
  );
}
