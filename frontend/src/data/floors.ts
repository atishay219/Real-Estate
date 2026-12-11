import type { Floor } from "@/types/property";

const FLOOR_NAMES: Record<number, { name: string; description: string }> = {
  15: { name: "Crown Sky Residences", description: "Top-floor residences with panoramic skyline vistas and private sky terrace access." },
  14: { name: "Horizon Residences", description: "Elevated corner layouts bathed in uninterrupted natural light." },
  13: { name: "Horizon Residences", description: "Expansive upper-tier residences overlooking the harbourfront." },
  12: { name: "Skyline Residences", description: "High-altitude living with deep cantilevered glass balconies." },
  11: { name: "Skyline Residences", description: "Refined architectural proportions above the urban canopy." },
  10: { name: "Signature Residences", description: "Our flagship tenth-level collection featuring balanced dual-aspect views." },
  9: { name: "Signature Residences", description: "Thoughtfully zoned floor plates with private foyer entries." },
  8: { name: "Gallery Residences", description: "Mid-rise serenity with framed views of the landscaped courtyard." },
  7: { name: "Gallery Residences", description: "Warm timber and stone finishes paired with floor-to-ceiling glazing." },
  6: { name: "Terrace Residences", description: "Generous outdoor terraces designed for indoor-outdoor entertaining." },
  5: { name: "Terrace Residences", description: "Elevated above the podium with direct access to wellness amenities." },
  4: { name: "Canopy Residences", description: "Surrounded by mature treetops and dappled natural light." },
  3: { name: "Canopy Residences", description: "Tranquil mid-lower residences overlooking the botanical pathways." },
  2: { name: "Podium Residences", description: "Seamless connection to the private resident lounge and courtyard." },
  1: { name: "Garden Residences", description: "Intimate ground-adjacent residences with lush greenery views." },
};

export const FLOORS: Floor[] = Array.from({ length: 15 }, (_, index) => {
  const floorNumber = 15 - index;
  const padded = String(floorNumber).padStart(2, "0");
  const meta = FLOOR_NAMES[floorNumber];
  return {
    id: `level-${padded}`,
    floorNumber,
    label: `LEVEL ${padded}`,
    name: meta.name,
    description: meta.description,
    elevationY: 1.8 + (floorNumber - 1) * 0.9,
    apartmentIds: [
      `A-${floorNumber}02`,
      `B-${floorNumber}02`,
      `C-${floorNumber}02`,
      `D-${floorNumber}02`,
    ],
  };
});

export function getFloorById(floorId: string): Floor {
  return FLOORS.find((f) => f.id === floorId) ?? FLOORS[5];
}
