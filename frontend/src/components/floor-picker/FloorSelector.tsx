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
      <aside className="hidden md:flex fixed right-6 top-28 z-30 w-72 flex-col rounded-sm border border-ivory/15 bg-charcoal/85 backdrop-blur-md shadow-2xl overflow-hidden pointer-events-auto">
        <div className="border-b border-ivory/10 px-5 py-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.26em] text-gold flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              Floor Selector
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-sage bg-sage/15 px-2 py-0.5 rounded-sm border border-sage/30">
              {availableCount} Available
            </span>
          </div>
          <h3 className="font-serif text-2xl text-ivory mt-2">
            {activeFloor.label}
          </h3>
          <p className="text-xs text-gold-soft mt-0.5">{activeFloor.name}</p>
          <p className="text-[11px] text-stone mt-1.5 leading-relaxed">
            {activeFloor.description}
          </p>
        </div>

        <div className="max-h-56 overflow-y-auto px-3 py-2 space-y-1">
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

        <div className="border-t border-ivory/10 p-4 bg-charcoal-elevated/60">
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

      <div className="md:hidden fixed bottom-4 inset-x-4 z-30 rounded-sm border border-ivory/15 bg-charcoal/90 backdrop-blur-md p-3.5 pointer-events-auto shadow-2xl">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
              {activeFloor.label} · {availableCount} Available
            </p>
            <p className="font-serif text-lg text-ivory leading-tight">
              {activeFloor.name}
            </p>
          </div>
          <Button size="sm" variant="primary" onClick={handleViewFloorPlan}>
            Floor Plan
            <ArrowRight className="w-3 h-3" />
          </Button>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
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
