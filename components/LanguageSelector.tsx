"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { SITE_LANGUAGES } from "@/utils/constants";
import { LANGUAGE_STORAGE_KEY } from "@/i18n/config";

export default function LanguageSelector() {
  const { i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const selected =
    SITE_LANGUAGES.find((language) => language.value === i18n.language) ?? SITE_LANGUAGES[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(value: string) {
    i18n.changeLanguage(value);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, value);
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="text-white cursor-pointer"
      >
        {selected.label}
      </button>

      {open && (
        <ul className="absolute right-0 top-full mt-2 min-w-35 rounded-lg bg-white shadow-lg overflow-hidden z-10">
          {SITE_LANGUAGES.map((language) => (
            <li key={language.value}>
              <button
                type="button"
                onClick={() => handleSelect(language.value)}
                className={`w-full text-left px-4 py-2 cursor-pointer hover:bg-gray-100 transition-colors duration-200 ${
                  selected.value === language.value ? "font-semibold" : ""
                }`}
              >
                {language.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
