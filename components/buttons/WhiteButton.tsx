import React from "react";
import Link from "next/link";

type WhiteButtonProps = {
  label: string;
  styles?: string;
  href?: string;
};

export default function WhiteButton({
  label,
  styles,
  href,
  ...props
}: WhiteButtonProps & (React.ButtonHTMLAttributes<HTMLButtonElement> | React.AnchorHTMLAttributes<HTMLAnchorElement>)) {
  const className = `bg-white text-black px-4 py-2 cursor-pointer hover:bg-sky-50 transition-all duration-300 rounded-[30px] inline-flex hover:shadow-[0px_8px_16px_0px_rgba(43,168,29,0.24)] ${styles}`;

  if (href) {
    return (
      <Link href={href} className={className} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {label}
      </Link>
    );
  }

  return (
    <button className={className} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {label}
    </button>
  );
}
