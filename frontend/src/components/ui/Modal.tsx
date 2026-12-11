"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  maxWidthClass?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = "max-w-2xl",
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${maxWidthClass} max-h-[92dvh] flex flex-col bg-charcoal-elevated border border-ivory/15 rounded-sm shadow-2xl my-auto overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shrink-0 flex items-start justify-between px-5 sm:px-6 py-4 sm:py-5 border-b border-ivory/10">
          <div className="min-w-0 pr-3">
            {subtitle && (
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-gold mb-1">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="font-serif text-xl sm:text-3xl font-medium text-ivory">
                {title}
              </h2>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="shrink-0 p-2 text-stone hover:text-ivory transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 sm:p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
