import React from "react";

export default function GreenButton({
  label,
  styles,
}: {
  label: string;
  styles?: string;
}) {
  return (
    <button
      className={`bg-green-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-green-600 transition-colors duration-300 rounded-[30px] inline-flex ${styles}`}
    >
      {label}
    </button>
  );
}
