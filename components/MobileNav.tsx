"use client";

import { useState } from "react";
import Image from "next/image";

export default function MobileNav({ menus }: { menus: { name: string; link: string }[] }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <span className="w-6 h-0.5 bg-white block" />
        <span className="w-6 h-0.5 bg-white block" />
        <span className="w-6 h-0.5 bg-white block" />
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 left-0 h-full w-72 bg-[#2c2c2c] z-50 transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-20 border-b border-white/10">
          <Image src="/logo.png" alt="Logo" width={120} height={36} />
          <button
            onClick={() => setOpen(false)}
            className="text-white text-3xl leading-none cursor-pointer"
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        <nav className="flex flex-col px-6 gap-6 mt-6">
          {menus.map((item) => (
            <a
              key={item.link}
              href={item.link}
              className="text-white text-lg"
              onClick={() => setOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
