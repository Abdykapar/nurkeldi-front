type ButtonProps = {
  label: string;
  styles?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function GreenButton({ label, styles, ...props }: ButtonProps) {
  return (
    <button
      className={`bg-(--color-green) text-white px-4 py-2 cursor-pointer hover:bg-green-600 transition-colors duration-300 rounded-[30px] inline-flex ${styles}`}
      {...props}
    >
      {label}
    </button>
  );
}
