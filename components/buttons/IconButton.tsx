import React from "react";

type IconButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
};

export default function IconButton({ children, ...props }: IconButtonProps) {
  return (
    <button
      className="rounded cursor-pointer transition-colors duration-300 rounded-[30px] inline-flex"
      {...props}
    >
      {children}
    </button>
  );
}
