import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary";

type ButtonBaseProps = {
  children: ReactNode;
  icon?: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  disabled?: boolean;
  target?: string;
  rel?: string;
};

type ButtonAsLinkProps = ButtonBaseProps & {
  href: string;
  type?: never;
};

type ButtonAsButtonProps = ButtonBaseProps & {
  href?: undefined;
  type?: "button" | "submit";
};

type ButtonProps = ButtonAsLinkProps | ButtonAsButtonProps;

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
  href,
  type = "button",
  className,
  disabled = false,
  target,
  rel,
}: ButtonProps) {
  const classes = cn(
    "flex w-full flex-1 items-center justify-center gap-2 rounded-lg px-10 py-3 text-base cursor-pointer",
    disabled ? disabledVariantClasses[variant] : variantClasses[variant],
    disabled && "cursor-not-allowed opacity-70",
    className,
  );

  if (href != null) {
    if (disabled) {
      return (
        <button
          type="button"
          disabled
          className={classes}>
          {children}
          {icon}
        </button>
      );
    }

    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={classes}>
        {children}
        {icon}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      className={classes}>
      {children}
      {icon}
    </button>
  );
}
