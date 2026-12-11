import type { Apartment, ApartmentTemplateId, AvailabilityStatus } from "@/types/property";

interface UnitTemplate {
  slot: "A" | "B" | "C" | "D";
  templateId: ApartmentTemplateId;
  type: string;
  superBuiltUpAreaSqFt: number;
  carpetAreaSqFt: number;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  facing: string;
  tower: "East Tower" | "West Tower";
  basePriceLakhs: number;
}

const TEMPLATES: UnitTemplate[] = [
  {
    slot: "A",
    templateId: "3-bed-corner",
    type: "3 Bed Corner",
    superBuiltUpAreaSqFt: 1850,
    carpetAreaSqFt: 1420,
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    facing: "North-East",
    tower: "East Tower",
    basePriceLakhs: 2850000,
  },
  {
    slot: "B",
    templateId: "2-bed-premium",
    type: "2 Bed Premium",
    superBuiltUpAreaSqFt: 1340,
    carpetAreaSqFt: 1020,
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    facing: "East",
    tower: "East Tower",
    basePriceLakhs: 1980000,
  },
  {
    slot: "C",
    templateId: "3-bed-premium",
    type: "3 Bed Premium",
    superBuiltUpAreaSqFt: 1920,
    carpetAreaSqFt: 1480,
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    facing: "South-West",
    tower: "West Tower",
    basePriceLakhs: 2990000,
  },
  {
    slot: "D",
    templateId: "2-bed-corner",
    type: "2 Bed Corner",
    superBuiltUpAreaSqFt: 1410,
    carpetAreaSqFt: 1085,
    bedrooms: 2,
    bathrooms: 2,
    balconies: 2,
    facing: "North-West",
    tower: "West Tower",
    basePriceLakhs: 2150000,
  },
];

function computeStatus(floorNumber: number, slot: "A" | "B" | "C" | "D"): AvailabilityStatus {
  if (floorNumber === 10 && slot === "A") return "Available";
  if (floorNumber === 10 && slot === "B") return "Available";
  if (floorNumber === 10 && slot === "C") return "Reserved";
  if (floorNumber === 10 && slot === "D") return "Sold";
  const seed = floorNumber * 7 + slot.charCodeAt(0);
  if (seed % 5 === 0) return "Sold";
  if (seed % 4 === 0) return "Reserved";
  return "Available";
}

function formatPrice(base: number, floorNumber: number): string {
  const adjusted = base + (floorNumber - 1) * 45000;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(adjusted);
}

export const APARTMENTS: Apartment[] = Array.from({ length: 15 }, (_, idx) => {
  const floorNumber = idx + 1;
  const padded = String(floorNumber).padStart(2, "0");
  const floorId = `level-${padded}`;
  return TEMPLATES.map((tpl) => {
    const unitCode = `${tpl.slot}-${floorNumber}02`;
    return {
      id: unitCode,
      unitCode,
      floorId,
      floorNumber,
      unitSlot: tpl.slot,
      templateId: tpl.templateId,
      type: tpl.type,
      superBuiltUpAreaSqFt: tpl.superBuiltUpAreaSqFt,
      carpetAreaSqFt: tpl.carpetAreaSqFt,
      bedrooms: tpl.bedrooms,
      bathrooms: tpl.bathrooms,
      balconies: tpl.balconies,
      facing: tpl.facing,
      status: computeStatus(floorNumber, tpl.slot),
      tower: tpl.tower,
      priceDisplay: formatPrice(tpl.basePriceLakhs, floorNumber),
    };
  });
}).flat();

export function getApartmentsByFloor(floorId: string): Apartment[] {
  return APARTMENTS.filter((apt) => apt.floorId === floorId);
}

export function getApartmentById(apartmentId: string | null): Apartment | undefined {
  if (!apartmentId) return undefined;
  return APARTMENTS.find((apt) => apt.id === apartmentId);
}
