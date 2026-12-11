"use client";

import { TOUR_ROOMS } from "@/data/rooms";
import type { TourRoomId } from "@/types/property";

interface RoomTabsProps {
  activeRoomId: TourRoomId;
  onSelectRoom: (roomId: TourRoomId) => void;
}

export function RoomTabs({ activeRoomId, onSelectRoom }: RoomTabsProps) {
  return (
    <div className="inline-flex items-center rounded-sm border border-ivory/15 bg-charcoal/85 p-1 backdrop-blur-md">
      {TOUR_ROOMS.map((room) => {
        const isActive = room.id === activeRoomId;
        return (
          <button
            key={room.id}
            type="button"
            onClick={() => onSelectRoom(room.id)}
            className={`px-4 py-2 text-[11px] uppercase tracking-[0.2em] rounded-sm transition-all cursor-pointer ${
              isActive
                ? "bg-gold text-charcoal font-semibold"
                : "text-ivory/80 hover:text-gold"
            }`}
          >
            {room.label}
          </button>
        );
      })}
    </div>
  );
}
