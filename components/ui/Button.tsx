import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = {
  children: ReactNode;
  icon?: ReactNode;
  variant?: ButtonVariant;
  href?: string;
  className?: string;
  disabled?: boolean;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent-900 text-accent-50 font-black hover:bg-accent-800",
  secondary: "border border-accent-700 text-gray-1000 font-bold hover:bg-accent-50",
};

const disabledVariantClasses: Record<ButtonVariant, string> = {
  primary: "bg-accent-900 text-accent-50 font-black",
  secondary: "border border-accent-700 text-gray-1000 font-bold",
};

export function Button({
  children,
  icon,
  variant = "primary",
  href = "#",
  className,
  disabled = false,
}: ButtonProps) {
  const classes = cn(
    "flex w-full flex-1 items-center justify-center gap-2 rounded-lg px-10 py-3 text-base",
    disabled ? disabledVariantClasses[variant] : variantClasses[variant],
    disabled && "cursor-not-allowed",
    className,
  );

  if (disabled) {
    return (
      <button type="button" disabled className={classes}>
        {children}
        {icon}
      </button>
    );
  }

  return (
    <a href={href} className={classes}>
      {children}
      {icon}
    </a>
  );
}
