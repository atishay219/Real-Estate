"use client";

import { ArrowRight, Bath, BedDouble, Maximize2, Sun } from "lucide-react";
import type { Apartment } from "@/types/property";
import { Button } from "@/components/ui/Button";

interface ApartmentInfoCardProps {
  apartment: Apartment;
  onViewApartment: () => void;
}

export function ApartmentInfoCard({
  apartment,
  onViewApartment,
}: ApartmentInfoCardProps) {
  const statusStyles: Record<Apartment["status"], string> = {
    Available: "bg-sage/20 text-[#92c4a6] border-sage/40",
    Reserved: "bg-gold/20 text-gold border-gold/40",
    Sold: "bg-stone/20 text-stone border-stone/40",
  };

  return (
    <div className="w-full md:w-88 rounded-sm border border-ivory/15 bg-charcoal/90 backdrop-blur-md p-6 shadow-2xl">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.26em] text-gold">
            {apartment.tower} · Level {apartment.floorNumber}
          </p>
          <h3 className="font-serif text-3xl text-ivory mt-1">
            {apartment.unitCode}
          </h3>
          <p className="text-sm text-beige/85 mt-0.5">{apartment.type}</p>
        </div>
        <span
          className={`text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 border rounded-sm ${statusStyles[apartment.status]}`}
        >
          {apartment.status}
        </span>
      </div>

      <div className="mt-5 pt-5 border-t border-ivory/10 grid grid-cols-2 gap-4 text-xs">
        <div className="flex items-center gap-2 text-ivory/85">
          <Maximize2 className="w-4 h-4 text-gold" />
          <span>{apartment.superBuiltUpAreaSqFt.toLocaleString()} sq. ft.</span>
        </div>
        <div className="flex items-center gap-2 text-ivory/85">
          <BedDouble className="w-4 h-4 text-gold" />
          <span>{apartment.bedrooms} Bedrooms</span>
        </div>
        <div className="flex items-center gap-2 text-ivory/85">
          <Bath className="w-4 h-4 text-gold" />
          <span>{apartment.bathrooms} Bathrooms</span>
        </div>
        <div className="flex items-center gap-2 text-ivory/85">
          <Sun className="w-4 h-4 text-gold" />
          <span>{apartment.balconies} Balconies</span>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-ivory/10 flex items-center justify-between text-xs">
        <span className="text-stone">Indicative Price</span>
        <span className="font-serif text-xl text-gold">{apartment.priceDisplay}</span>
      </div>

      <Button
        size="md"
        variant="primary"
        className="w-full mt-5"
        onClick={onViewApartment}
      >
        View Apartment
        <ArrowRight className="w-3.5 h-3.5" />
      </Button>
    </div>
  );
}
