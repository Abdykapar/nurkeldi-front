type ButtonProps = {
  label: string;
  styles?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function GreenButton({ label, styles, ...props }: ButtonProps) {
  return (
    <button
      className={`bg-(--color-green) text-white px-4 py-2 cursor-pointer hover:bg-green-600 transition-all duration-300 rounded-[30px] inline-flex hover:shadow-[0px_8px_16px_0px_rgba(43,168,29,0.24)] ${styles}`}
      {...props}
    >
      {label}
    </button>
  );
}
