export type AvailabilityStatus = "Available" | "Reserved" | "Sold";

export type ApartmentTemplateId = "3-bed-corner" | "2-bed-premium" | "3-bed-premium" | "2-bed-corner";

export type LightingMode = "day" | "sunset" | "night";

export type ActiveView = "hero" | "floor" | "apartment" | "tour";

export type TourRoomId = "living-kitchen" | "master-bedroom";

export interface Apartment {
  id: string;
  unitCode: string;
  floorId: string;
  floorNumber: number;
  unitSlot: "A" | "B" | "C" | "D";
  templateId: ApartmentTemplateId;
  type: string;
  superBuiltUpAreaSqFt: number;
  carpetAreaSqFt: number;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  facing: string;
  status: AvailabilityStatus;
  tower: "East Tower" | "West Tower";
  priceDisplay: string;
}

export interface Floor {
  id: string;
  floorNumber: number;
  label: string;
  name: string;
  description: string;
  elevationY: number;
  apartmentIds: string[];
}

export interface RoomTourItem {
  id: TourRoomId;
  label: string;
  title: string;
  subtitle: string;
  panoramaUrl: string;
  initialYaw: number;
}
