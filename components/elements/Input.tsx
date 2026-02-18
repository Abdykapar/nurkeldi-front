import React from "react";

export default function Input({
  name,
  placeholder,
  styles
}: {
  name: string;
  placeholder: string;
  styles?: string;
}) {
  return (
    <input
      className={`w-full h-12 p-4 bg-(--color-gray) rounded-lg ${styles}`}
      name={name}
      placeholder={placeholder}
    />
  );
}
