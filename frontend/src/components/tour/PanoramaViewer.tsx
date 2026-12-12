"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { ArrowLeft, Calendar, Compass, ZoomIn, ZoomOut } from "lucide-react";
import { RoomTabs } from "@/components/tour/RoomTabs";
import { Button } from "@/components/ui/Button";
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary";
import { TOUR_ROOMS } from "@/data/rooms";
import { getApartmentById } from "@/data/apartments";
import { usePropertyStore } from "@/store/propertyStore";

function PanoramaSphere({ panoramaUrl }: { panoramaUrl: string }) {
  const texture = useTexture(panoramaUrl);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.repeat.x = -1;

  return (
    <mesh>
      <sphereGeometry args={[500, 64, 48]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} toneMapped={false} />
    </mesh>
  );
}

function FovController({ fov }: { fov: number }) {
  const { camera } = useThree();

  useEffect(() => {
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }, [camera, fov]);

  return null;
}

export function PanoramaViewer() {
  const activeRoomId = usePropertyStore((s) => s.activeRoomId);
  const setActiveRoomId = usePropertyStore((s) => s.setActiveRoomId);
  const setActiveView = usePropertyStore((s) => s.setActiveView);
  const selectedApartmentId = usePropertyStore((s) => s.selectedApartmentId);
  const openBooking = usePropertyStore((s) => s.openBooking);

  const [fov, setFov] = useState(72);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const activeRoom =
    TOUR_ROOMS.find((r) => r.id === activeRoomId) ?? TOUR_ROOMS[0];
  const apartment = getApartmentById(selectedApartmentId);
  const isAvailable = apartment ? apartment.status === "Available" : true;

  const handleRoomSwitch = (roomId: typeof activeRoomId) => {
    if (roomId === activeRoomId) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveRoomId(roomId);
      setIsTransitioning(false);
    }, 180);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    setFov((prev) => Math.min(88, Math.max(42, prev + e.deltaY * 0.03)));
  };

  return (
    <section
      className="fixed inset-0 z-40 bg-charcoal flex flex-col"
      onWheel={handleWheel}
    >
      <div className="z-20 border-b border-ivory/10 bg-charcoal/95 backdrop-blur-md px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setActiveView("apartment")}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/80 hover:text-gold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Floor Plan
          </button>
          <span className="hidden sm:inline-block h-4 w-px bg-ivory/15" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-gold">
              360° Interior Tour {apartment ? `· ${apartment.unitCode}` : ""}
            </p>
            <h2 className="font-serif text-xl sm:text-2xl text-ivory">
              {activeRoom.title}
            </h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <RoomTabs activeRoomId={activeRoomId} onSelectRoom={handleRoomSwitch} />
          {apartment && (
            <Button
              size="sm"
              variant="primary"
              disabled={!isAvailable}
              onClick={() => openBooking(apartment.id)}
              className="w-full sm:w-auto"
            >
              <Calendar className="w-3.5 h-3.5" />
              {isAvailable ? "Book a Viewing" : apartment.status}
            </Button>
          )}
        </div>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <div
          className={`h-full w-full transition-opacity duration-300 ${
            isTransitioning ? "opacity-20" : "opacity-100"
          }`}
        >
          <WebGLErrorBoundary title="360° Panorama Paused">
            <Canvas
              dpr={[1, 2]}
              camera={{ position: [0, 0, 0.1], fov: 72, near: 0.1, far: 1000 }}
            >
              <FovController fov={fov} />
              <Suspense fallback={null}>
                <PanoramaSphere panoramaUrl={activeRoom.panoramaUrl} />
              </Suspense>
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableDamping
                dampingFactor={0.07}
                rotateSpeed={-0.45}
              />
            </Canvas>
          </WebGLErrorBoundary>
        </div>

        <div className="pointer-events-none absolute bottom-4 inset-x-4 sm:bottom-6 sm:inset-x-8 flex items-end justify-between gap-3 z-20">
          <div className="max-w-md min-w-0 rounded-sm border border-ivory/15 bg-charcoal/85 px-4 py-3 sm:px-5 sm:py-4 backdrop-blur-md">
            <p className="text-[10px] uppercase tracking-[0.22em] text-gold flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Drag to Look · Scroll to Zoom</span>
            </p>
            <p className="mt-1 text-xs text-ivory/85 leading-relaxed hidden sm:block">
              {activeRoom.subtitle}
            </p>
          </div>

          <div className="pointer-events-auto shrink-0 flex items-center gap-2">
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => setFov((prev) => Math.min(88, prev + 8))}
              className="p-2.5 rounded-sm border border-ivory/20 bg-charcoal/85 text-ivory hover:border-gold hover:text-gold transition-colors cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setFov((prev) => Math.max(42, prev - 8))}
              className="p-2.5 rounded-sm border border-ivory/20 bg-charcoal/85 text-ivory hover:border-gold hover:text-gold transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
