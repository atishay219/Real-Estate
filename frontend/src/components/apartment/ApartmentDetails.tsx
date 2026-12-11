"use client";

import { ArrowLeft, Calendar, Eye } from "lucide-react";
import { ApartmentFloorPlan } from "@/components/apartment/ApartmentFloorPlan";
import { Button } from "@/components/ui/Button";
import { getApartmentById } from "@/data/apartments";
import { getFloorById } from "@/data/floors";
import { usePropertyStore } from "@/store/propertyStore";

export function ApartmentDetails() {
  const selectedFloorId = usePropertyStore((s) => s.selectedFloorId);
  const selectedApartmentId = usePropertyStore((s) => s.selectedApartmentId);
  const setActiveView = usePropertyStore((s) => s.setActiveView);
  const openBooking = usePropertyStore((s) => s.openBooking);

  const floor = getFloorById(selectedFloorId);
  const apartment = getApartmentById(selectedApartmentId);

  if (!apartment) return null;

  const isAvailable = apartment.status === "Available";

  return (
    <section className="fixed inset-0 z-40 bg-charcoal overflow-y-auto">
      <div className="sticky top-0 z-20 border-b border-ivory/10 bg-charcoal/95 backdrop-blur-md px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setActiveView("floor")}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/80 hover:text-gold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {floor.label}
          </button>
          <span className="hidden sm:inline-block h-4 w-px bg-ivory/15" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-gold">
              {apartment.tower} · {floor.label}
            </p>
            <h2 className="font-serif text-xl sm:text-2xl text-ivory">
              Residence {apartment.unitCode} — {apartment.type}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
          <Button
            size="sm"
            variant="secondary"
            className="flex-1 sm:flex-none"
            onClick={() => setActiveView("tour")}
          >
            <Eye className="w-3.5 h-3.5" />
            360° Room Tour
          </Button>
          <Button
            size="sm"
            variant="primary"
            className="flex-1 sm:flex-none"
            disabled={!isAvailable}
            onClick={() => openBooking(apartment.id)}
          >
            <Calendar className="w-3.5 h-3.5" />
            {isAvailable ? "Book a Viewing" : `Status: ${apartment.status}`}
          </Button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <ApartmentFloorPlan apartment={apartment} />
        </div>

        <aside className="lg:col-span-4 rounded-sm border border-ivory/15 bg-charcoal-elevated/90 p-6 space-y-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.26em] text-gold">
              Residence Specification
            </p>
            <h3 className="font-serif text-3xl text-ivory mt-1">
              {apartment.unitCode}
            </h3>
            <p className="text-sm text-beige/85 mt-0.5">{apartment.type}</p>
          </div>

          <div className="space-y-3 border-t border-ivory/10 pt-5 text-sm">
            <div className="flex justify-between">
              <span className="text-stone">Availability</span>
              <span className="text-gold font-medium">{apartment.status}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone">Super Built-Up Area</span>
              <span className="text-ivory">
                {apartment.superBuiltUpAreaSqFt.toLocaleString()} sq. ft.
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone">Carpet Area</span>
              <span className="text-ivory">
                {apartment.carpetAreaSqFt.toLocaleString()} sq. ft.
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone">Bedrooms</span>
              <span className="text-ivory">{apartment.bedrooms}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone">Bathrooms</span>
              <span className="text-ivory">{apartment.bathrooms}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone">Balconies</span>
              <span className="text-ivory">{apartment.balconies}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone">Facing Direction</span>
              <span className="text-ivory">{apartment.facing}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-ivory/10">
              <span className="text-stone">Indicative Price</span>
              <span className="font-serif text-xl text-gold">
                {apartment.priceDisplay}
              </span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <Button
              size="md"
              variant="outline"
              className="w-full"
              onClick={() => setActiveView("tour")}
            >
              <Eye className="w-4 h-4" />
              Explore 360° Room Tour
            </Button>
            <Button
              size="md"
              variant="primary"
              className="w-full"
              disabled={!isAvailable}
              onClick={() => openBooking(apartment.id)}
            >
              <Calendar className="w-4 h-4" />
              {isAvailable ? "Book a Viewing" : `Unavailable (${apartment.status})`}
            </Button>
            {!isAvailable && (
              <p className="text-[11px] text-stone text-center">
                Viewing requests are only accepted for available residences.
              </p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
