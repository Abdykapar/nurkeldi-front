"use client";

import { useState, useRef, useEffect } from "react";
import ProfileIcon from "./icons/ProfileIcon";

export default function ProfileDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 cursor-pointer"
      >
        <ProfileIcon />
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
            Кабинет
          </a>
          <button
            className="w-full text-left px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 rounded-xl"
            onClick={() => setOpen(false)}
          >
            Выйти
          </button>
        </div>
      )}
    </div>
  );
}
