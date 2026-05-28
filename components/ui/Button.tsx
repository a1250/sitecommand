"use client";

import { ReactNode, ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  href?: string;
  className?: string;
  as?: "button" | "a";
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-accent text-white hover:bg-[#e85a0e] active:bg-[#d04f0b] shadow-[0_0_24px_rgba(255,106,26,0.25)] hover:shadow-[0_0_32px_rgba(255,106,26,0.4)]",
  secondary:
    "bg-surface2 text-primary border border-white/10 hover:bg-white/5 hover:border-white/20",
  ghost:
    "text-muted hover:text-primary hover:bg-white/5",
  outline:
    "border border-accent/50 text-accent hover:bg-accent/10 hover:border-accent",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  children,
  href,
  className = "",
  as: Tag = "button",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50";

  const classes = `${base} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
