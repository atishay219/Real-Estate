"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FloorSelector } from "@/components/floor-picker/FloorSelector";
import { usePropertyStore } from "@/store/propertyStore";

const BuildingScene = dynamic(
  () => import("@/components/hero/BuildingScene").then((m) => m.BuildingScene),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full bg-[radial-gradient(circle_at_60%_40%,rgba(200,169,106,0.14),rgba(18,20,23,1)_70%)] flex items-center justify-center">
        <div className="text-center text-stone/80 text-xs uppercase tracking-[0.3em]">
          Initializing 3D Architecture...
        </div>
      </div>
    ),
  }
);

interface HeroSectionProps {
  children?: ReactNode;
}

export function HeroSection({ children }: HeroSectionProps) {
  const openBooking = usePropertyStore((s) => s.openBooking);

  return (
    <section className="relative h-screen min-h-[680px] w-full overflow-hidden bg-charcoal pt-20">
      <div className="absolute inset-0 z-0">
        <BuildingScene />
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-charcoal/80 via-charcoal/15 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-10 bg-gradient-to-t from-charcoal to-transparent" />

      <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-between px-4 sm:px-8 py-10 pointer-events-none">
        <div className="my-auto max-w-md pointer-events-auto">
          <p className="text-[11px] uppercase tracking-[0.32em] text-gold mb-3">
            Harbourfront District · Pre-Completion Showcase
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-[0.06em] text-ivory leading-[1.05]">
            AURELLE RESIDENCES
          </h1>
          <p className="mt-4 text-base sm:text-lg text-beige/90 font-light tracking-wide">
            Elevated Living. Redefined.
          </p>
          <p className="mt-4 max-w-sm text-sm text-ivory/70 leading-relaxed">
            Drag to orbit, scroll to zoom, or click any floor on the twin
            towers to inspect residences.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" onClick={() => openBooking(null)}>
              Book a Viewing
            </Button>
            <a
              href="#residences"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-ivory/80 hover:text-gold transition-colors px-4 py-3 border border-ivory/15 rounded-sm bg-charcoal/50 backdrop-blur-sm"
            >
              Explore Residences
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <a
            href="#about"
            className="pointer-events-auto flex flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.3em] text-ivory/60 hover:text-gold transition-colors"
          >
            <span>Scroll to Discover</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>

      <FloorSelector />

      {children}
    </section>
  );
}
