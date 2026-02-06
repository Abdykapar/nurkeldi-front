import React from "react";

export default function IconButton({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <button className="rounded cursor-pointer transition-colors duration-300 rounded-[30px] inline-flex">
      {children}
    </button>
  );
}
