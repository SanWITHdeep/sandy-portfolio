import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "rounded-full px-7 py-3 font-medium transition-all duration-300",

        variant === "primary"
          ? "bg-white text-black hover:scale-105"
          : "border border-white/20 hover:bg-white hover:text-black",

        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}