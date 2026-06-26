import { ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "rounded-full px-7 py-3 transition-all duration-300 font-medium",
  {
    variants: {
      variant: {
        primary: "bg-white text-black hover:scale-105",
        secondary:
          "border border-white/20 hover:bg-white hover:text-black",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  }
);

type Props = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export default function Button({
  className,
  variant,
  ...props
}: Props) {
  return (
    <button
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    />
  );
}