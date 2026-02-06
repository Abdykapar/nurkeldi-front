import React from "react";

export default function BlackButton({
  label,
  styles,
}: {
  label: string;
  styles?: string;
}) {
  return (
    <button
      className={`bg-[var(--color-black)] text-white px-4 py-2 rounded cursor-pointer hover:bg-stone-900 transition-colors duration-300 rounded-[30px] inline-flex ${styles}`}
    >
      {label}
    </button>
  );
}
