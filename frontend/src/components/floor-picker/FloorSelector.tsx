"use client";

import { ArrowRight, Layers } from "lucide-react";
import { FLOORS, getFloorById } from "@/data/floors";
import { getApartmentsByFloor } from "@/data/apartments";
import { usePropertyStore } from "@/store/propertyStore";
import { Button } from "@/components/ui/Button";

export function FloorSelector() {
  const selectedFloorId = usePropertyStore((s) => s.selectedFloorId);
  const setSelectedFloorId = usePropertyStore((s) => s.setSelectedFloorId);
  const setActiveView = usePropertyStore((s) => s.setActiveView);
  const setSelectedApartmentId = usePropertyStore((s) => s.setSelectedApartmentId);

  const activeFloor = getFloorById(selectedFloorId);
  const apartments = getApartmentsByFloor(activeFloor.id);
  const availableCount = apartments.filter((a) => a.status === "Available").length;

  const handleViewFloorPlan = () => {
    const firstAvailable =
      apartments.find((a) => a.status === "Available") ?? apartments[0];
    if (firstAvailable) {
      setSelectedApartmentId(firstAvailable.id);
    }
    setActiveView("floor");
  };

  return (
    <>
      <aside className="hidden md:flex fixed right-4 lg:right-6 top-24 z-30 w-64 lg:w-72 max-h-[calc(100dvh-7rem)] flex-col rounded-sm border border-ivory/15 bg-charcoal/88 backdrop-blur-md shadow-2xl overflow-hidden pointer-events-auto">
        <div className="shrink-0 border-b border-ivory/10 px-4 lg:px-5 py-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-[0.24em] text-gold flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              Floor Selector
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-sage bg-sage/15 px-2 py-0.5 rounded-sm border border-sage/30 whitespace-nowrap">
              {availableCount} Available
            </span>
          </div>
          <h3 className="font-serif text-xl lg:text-2xl text-ivory mt-1.5">
            {activeFloor.label}
          </h3>
          <p className="text-xs text-gold-soft mt-0.5">{activeFloor.name}</p>
          <p className="text-[11px] text-stone mt-1 leading-relaxed line-clamp-2">
            {activeFloor.description}
          </p>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-3 py-2 space-y-1">
          {FLOORS.map((floor) => {
            const isSelected = floor.id === selectedFloorId;
            const unitCount = getApartmentsByFloor(floor.id).filter(
              (a) => a.status === "Available"
            ).length;
            return (
              <button
                key={floor.id}
                type="button"
                onClick={() => setSelectedFloorId(floor.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-sm text-left transition-all cursor-pointer ${
                  isSelected
                    ? "bg-gold text-charcoal font-semibold"
                    : "text-ivory/80 hover:bg-ivory/5 hover:text-gold"
                }`}
              >
                <span className="text-[11px] tracking-[0.2em] uppercase">
                  {floor.label}
                </span>
                <span
                  className={`text-[10px] ${
                    isSelected ? "text-charcoal/80" : "text-stone"
                  }`}
                >
                  {unitCount}/4 Avail
                </span>
              </button>
            );
          })}
        </div>

        <div className="shrink-0 border-t border-ivory/10 p-3.5 bg-charcoal-elevated/70">
          <Button
            size="md"
            variant="primary"
            className="w-full"
            onClick={handleViewFloorPlan}
          >
            View Floor Plan
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </aside>

      <div className="md:hidden fixed bottom-3 inset-x-3 z-30 rounded-sm border border-ivory/15 bg-charcoal/92 backdrop-blur-md p-3 pointer-events-auto shadow-2xl">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold truncate">
              {activeFloor.label} · {availableCount} Available
            </p>
            <p className="font-serif text-base text-ivory leading-tight truncate">
              {activeFloor.name}
            </p>
          </div>
          <Button
            size="sm"
            variant="primary"
            className="shrink-0"
            onClick={handleViewFloorPlan}
          >
            Floor Plan
            <ArrowRight className="w-3 h-3" />
          </Button>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {FLOORS.map((floor) => {
            const isSelected = floor.id === selectedFloorId;
            return (
              <button
                key={floor.id}
                type="button"
                onClick={() => setSelectedFloorId(floor.id)}
                className={`shrink-0 px-2.5 py-1.5 rounded-sm text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-gold text-charcoal font-semibold"
                    : "bg-ivory/5 text-ivory/75 border border-ivory/10"
                }`}
              >
                L{String(floor.floorNumber).padStart(2, "0")}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
