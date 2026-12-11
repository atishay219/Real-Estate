"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 uppercase tracking-[0.18em] font-medium transition-all duration-300 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed";

  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary:
      "bg-gold text-charcoal hover:bg-gold-soft shadow-[0_10px_30px_rgba(200,169,106,0.2)]",
    secondary:
      "bg-charcoal-elevated text-ivory border border-ivory/15 hover:border-gold/60 hover:text-gold",
    outline:
      "bg-transparent text-ivory border border-gold/60 hover:bg-gold hover:text-charcoal",
    ghost:
      "bg-transparent text-ivory/80 hover:text-gold hover:bg-ivory/5",
  };

  const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
    sm: "text-[11px] px-4 py-2 rounded-sm",
    md: "text-xs px-6 py-3 rounded-sm",
    lg: "text-xs px-8 py-4 rounded-sm",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
