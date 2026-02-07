import React from "react";

export default function LeftCircleArrow() {
  return (
    <svg
      width={48}
      height={48}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx={24}
        cy={24}
        r={23.25}
        transform="matrix(-1 0 0 1 48 0)"
        stroke="#2C2C2C"
        strokeWidth={1.5}
      />
      <path
        d="M27.09 31.9201L20.57 25.4001C19.8 24.6301 19.8 23.3701 20.57 22.6001L27.09 16.0801"
        stroke="#2C2C2C"
        strokeWidth={1.5}
        strokeMiterlimit={10}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
