import React from "react";

export default function GrayButton({
  label,
  styles,
}: {
  label: string;
  styles?: string;
}) {
  return (
    <button
      className={`bg-inherit hover:bg-white hover:text-black border border-white text-white rounded cursor-pointer transition-all duration-300 rounded-[30px] inline-flex items-center justify-center h-[48px] px-6 hover:shadow-[0px_8px_16px_0px_rgba(43,168,29,0.24)] ${styles}`}
    >
      {label}
    </button>
  );
}
