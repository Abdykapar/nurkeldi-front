import React from "react";

export default function RedButton({
  label,
  styles,
}: {
  label: string;
  styles?: string;
}) {
  return (
    <button
      className={`bg-[var(--color-red)] hover:bg-[var(--color-red)/10] text-white rounded cursor-pointer transition-colors duration-300 rounded-[30px] inline-flex items-center justify-center h-[48px] px-6 ${styles}`}
    >
      {label}
    </button>
  );
}
