type RedButtonProps = {
  label: string;
  styles?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function RedButton({ label, styles, ...props }: RedButtonProps) {
  return (
    <button
      className={`bg-(--color-red) hover:bg-red-500 text-white cursor-pointer transition-all duration-300 rounded-[30px] inline-flex items-center justify-center h-12 px-6 hover:shadow-[0px_8px_16px_0px_rgba(43,168,29,0.24)] ${styles}`}
      {...props}
    >
      {label}
    </button>
  );
}
