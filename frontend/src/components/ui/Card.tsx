import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-charcoal-elevated/90 backdrop-blur-md border border-ivory/10 rounded-sm ${className}`}
    >
      {children}
    </div>
  );
}
