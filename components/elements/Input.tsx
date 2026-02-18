import React from "react";

export default function Input({
  name,
  placeholder,
  styles,
  Icon,
  Suffix,
  inputProps
}: {
  name: string;
  placeholder: string;
  styles?: string;
  Icon?: React.ElementType;
  Suffix?: React.ElementType;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
}) {
  return (
    <div className="relative w-full">
      {Icon ? (
        <div className="absolute top-3 left-4">
          <Icon />
        </div>
      ) : null}
      <input
        className={`w-full h-12 p-4 outline-0 ${Icon ? "pl-14" : ""} bg-(--color-gray) rounded-lg ${styles}`}
        name={name}
        placeholder={placeholder}
        {...inputProps}
      />

      {Suffix ? (
        <div className="absolute top-3 right-4">
          <Suffix />
        </div>
      ) : null}
    </div>
  );
}
