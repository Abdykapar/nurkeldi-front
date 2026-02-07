import React from "react";

export default function RightCircleArrow({
  color = "#E40613",
}: {
  color?: string;
}) {
  return (
    <svg
      width={48}
      height={48}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx={24} cy={24} r={23.25} stroke={color} strokeWidth={1.5} />
      <path
        d="M20.91 31.9201L27.43 25.4001C28.2 24.6301 28.2 23.3701 27.43 22.6001L20.91 16.0801"
        stroke={color}
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
