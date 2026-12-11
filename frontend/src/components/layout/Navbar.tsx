"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { usePropertyStore } from "@/store/propertyStore";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Residences", href: "/#residences" },
  { label: "Architecture", href: "/#architecture" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const openBooking = usePropertyStore((s) => s.openBooking);
  const setActiveView = usePropertyStore((s) => s.setActiveView);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-ivory/10 bg-charcoal/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link
          href="/"
          onClick={() => setActiveView("hero")}
          className="flex flex-col leading-none group"
        >
          <span className="font-serif text-xl sm:text-2xl tracking-[0.22em] text-ivory group-hover:text-gold transition-colors">
            AURELLE
          </span>
          <span className="text-[9px] uppercase tracking-[0.42em] text-gold mt-1">
            Residences
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[11px] uppercase tracking-[0.22em] text-ivory/80 hover:text-gold transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Button
            size="sm"
            variant="outline"
            onClick={() => openBooking(null)}
          >
            Book a Viewing
          </Button>
        </div>

        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          className="lg:hidden p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-ivory/10 bg-charcoal px-6 py-6 flex flex-col gap-5">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-xs uppercase tracking-[0.24em] text-ivory/85 hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
          <Button
            size="md"
            variant="primary"
            className="w-full mt-2"
            onClick={() => {
              setMobileOpen(false);
              openBooking(null);
            }}
          >
            Book a Viewing
          </Button>
        </div>
      )}
    </header>
  );
}
