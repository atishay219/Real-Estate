"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { ChevronDown, Moon, RotateCcw, Sun, Sunset } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FloorSelector } from "@/components/floor-picker/FloorSelector";
import { usePropertyStore } from "@/store/propertyStore";
import type { LightingMode } from "@/types/property";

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
  const triggerCameraReset = usePropertyStore((s) => s.triggerCameraReset);
  const lightingMode = usePropertyStore((s) => s.lightingMode);
  const setLightingMode = usePropertyStore((s) => s.setLightingMode);

  const modes: { id: LightingMode; label: string; icon: typeof Sun }[] = [
    { id: "day", label: "Day", icon: Sun },
    { id: "sunset", label: "Sunset", icon: Sunset },
    { id: "night", label: "Night", icon: Moon },
  ];

  return (
    <section className="relative h-[100dvh] min-h-[500px] w-full overflow-hidden bg-charcoal pt-20">
      <div className="absolute inset-0 z-0">
        <BuildingScene />
      </div>

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-charcoal/85 via-charcoal/25 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-10 bg-gradient-to-t from-charcoal to-transparent" />

      <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-8 pb-36 md:pb-16 pointer-events-none">
        <div className="max-w-sm lg:max-w-md pointer-events-auto">
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-gold mb-2">
            Harbourfront District · Pre-Completion Showcase
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-normal tracking-[0.06em] text-ivory leading-[1.06]">
            AURELLE RESIDENCES
          </h1>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base lg:text-lg text-beige/90 font-light tracking-wide">
            Elevated Living. Redefined.
          </p>
          <p className="mt-2.5 max-w-sm text-xs sm:text-sm text-ivory/75 leading-relaxed">
            Drag to orbit, scroll to zoom, or click any floor on the twin
            towers to inspect residences.
          </p>

          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3">
            <Button size="md" onClick={() => openBooking(null)}>
              Book a Viewing
            </Button>
            <a
              href="#residences"
              className="inline-flex items-center gap-2 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-ivory/85 hover:text-gold transition-colors px-4 py-3 border border-ivory/20 rounded-sm bg-charcoal/55 backdrop-blur-sm"
            >
              Explore Residences
            </a>
          </div>
        </div>

        <div className="hidden md:flex absolute bottom-4 left-1/2 -translate-x-1/2 items-center justify-center">
          <a
            href="#about"
            className="pointer-events-auto flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.28em] text-ivory/60 hover:text-gold transition-colors"
          >
            <span>Scroll to Discover</span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </div>

      <div className="absolute top-24 right-3 z-30 flex md:hidden items-center gap-1.5 pointer-events-auto">
        <button
          type="button"
          aria-label="Reset camera"
          onClick={triggerCameraReset}
          className="inline-flex items-center justify-center rounded-sm border border-ivory/25 bg-charcoal/90 p-2 text-ivory backdrop-blur-md hover:border-gold hover:text-gold transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <div className="inline-flex items-center rounded-sm border border-ivory/25 bg-charcoal/90 p-0.5 backdrop-blur-md">
          {modes.map((m) => {
            const Icon = m.icon;
            const active = lightingMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-label={m.label}
                onClick={() => setLightingMode(m.id)}
                className={`p-1.5 rounded-sm transition-colors cursor-pointer ${
                  active ? "bg-gold text-charcoal" : "text-ivory/85"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </button>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-5 left-4 lg:left-6 z-30 hidden md:flex items-center gap-2 pointer-events-auto">
        <button
          type="button"
          onClick={triggerCameraReset}
          className="inline-flex items-center gap-2 rounded-sm border border-ivory/25 bg-charcoal/90 px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] text-ivory backdrop-blur-md hover:border-gold hover:text-gold transition-colors cursor-pointer shadow-lg"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Camera
        </button>

        <div className="inline-flex items-center rounded-sm border border-ivory/25 bg-charcoal/90 p-0.5 backdrop-blur-md shadow-lg">
          {modes.map((m) => {
            const Icon = m.icon;
            const active = lightingMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setLightingMode(m.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] rounded-sm transition-colors cursor-pointer ${
                  active
                    ? "bg-gold text-charcoal font-semibold"
                    : "text-ivory/85 hover:text-gold"
                }`}
              >
                <Icon className="w-3 h-3" />
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      <FloorSelector />

      {children}
    </section>
  );
}
