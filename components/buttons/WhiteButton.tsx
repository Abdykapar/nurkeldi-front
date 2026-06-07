import React from "react";

export default function WhiteButton({ label, styles }: { label: string; styles?: string }) {
  return (
    <button
      className={`bg-white text-black px-4 py-2 cursor-pointer hover:bg-sky-50 transition-colors duration-300 rounded-[30px] inline-flex ${styles}`}
    >
      {label}
    </button>
  );
}
