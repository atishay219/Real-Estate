import { create } from "zustand";
import type { ActiveView, LightingMode, TourRoomId } from "@/types/property";

interface PropertyState {
  selectedFloorId: string;
  selectedApartmentId: string | null;
  hoveredApartmentId: string | null;
  activeView: ActiveView;
  activeRoomId: TourRoomId;
  lightingMode: LightingMode;
  isBookingOpen: boolean;
  cameraResetTrigger: number;
  setSelectedFloorId: (floorId: string) => void;
  setSelectedApartmentId: (apartmentId: string | null) => void;
  setHoveredApartmentId: (apartmentId: string | null) => void;
  setActiveView: (view: ActiveView) => void;
  setActiveRoomId: (roomId: TourRoomId) => void;
  setLightingMode: (mode: LightingMode) => void;
  openBooking: (apartmentId?: string | null) => void;
  closeBooking: () => void;
  triggerCameraReset: () => void;
}

export const usePropertyStore = create<PropertyState>((set) => ({
  selectedFloorId: "level-10",
  selectedApartmentId: "A-1002",
  hoveredApartmentId: null,
  activeView: "hero",
  activeRoomId: "living-kitchen",
  lightingMode: "day",
  isBookingOpen: false,
  cameraResetTrigger: 0,
  setSelectedFloorId: (floorId) => set({ selectedFloorId: floorId }),
  setSelectedApartmentId: (apartmentId) => set({ selectedApartmentId: apartmentId }),
  setHoveredApartmentId: (apartmentId) => set({ hoveredApartmentId: apartmentId }),
  setActiveView: (view) => set({ activeView: view }),
  setActiveRoomId: (roomId) => set({ activeRoomId: roomId }),
  setLightingMode: (mode) => set({ lightingMode: mode }),
  openBooking: (apartmentId) =>
    set((state) => ({
      isBookingOpen: true,
      selectedApartmentId: apartmentId !== undefined ? apartmentId : state.selectedApartmentId,
    })),
  closeBooking: () => set({ isBookingOpen: false }),
  triggerCameraReset: () => set((state) => ({ cameraResetTrigger: state.cameraResetTrigger + 1 })),
}));
