"use client";

import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ArrowLeft } from "lucide-react";
import { ApartmentMesh } from "@/components/floor-view/ApartmentMesh";
import { ApartmentInfoCard } from "@/components/floor-view/ApartmentInfoCard";
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary";
import { getFloorById, FLOORS } from "@/data/floors";
import { getApartmentsByFloor } from "@/data/apartments";
import { usePropertyStore } from "@/store/propertyStore";

const UNIT_LAYOUTS: Record<
  "A" | "B" | "C" | "D",
  { pos: [number, number, number]; size: [number, number]; balcony: "north" | "south" | "east" | "west" }
> = {
  A: { pos: [-3.9, 0, -2.9], size: [5.4, 4.0], balcony: "north" },
  B: { pos: [3.9, 0, -2.9], size: [5.0, 4.0], balcony: "east" },
  C: { pos: [3.9, 0, 2.9], size: [5.4, 4.0], balcony: "south" },
  D: { pos: [-3.9, 0, 2.9], size: [5.0, 4.0], balcony: "west" },
};

export function FloorScene() {
  const selectedFloorId = usePropertyStore((s) => s.selectedFloorId);
  const selectedApartmentId = usePropertyStore((s) => s.selectedApartmentId);
  const hoveredApartmentId = usePropertyStore((s) => s.hoveredApartmentId);
  const setSelectedFloorId = usePropertyStore((s) => s.setSelectedFloorId);
  const setSelectedApartmentId = usePropertyStore((s) => s.setSelectedApartmentId);
  const setHoveredApartmentId = usePropertyStore((s) => s.setHoveredApartmentId);
  const setActiveView = usePropertyStore((s) => s.setActiveView);

  const floor = getFloorById(selectedFloorId);
  const apartments = useMemo(() => getApartmentsByFloor(floor.id), [floor.id]);

  const activeApartment =
    apartments.find((a) => a.id === hoveredApartmentId) ??
    apartments.find((a) => a.id === selectedApartmentId) ??
    apartments[0];

  return (
    <section className="fixed inset-0 z-40 bg-charcoal flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-4 px-4 sm:px-8 py-4 border-b border-ivory/10 bg-charcoal/95 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setActiveView("hero")}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/80 hover:text-gold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to 3D Building
          </button>
          <span className="hidden sm:inline-block h-4 w-px bg-ivory/15" />
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-gold">
              {floor.label}
            </p>
            <h2 className="font-serif text-xl sm:text-2xl text-ivory">
              {floor.name}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="floor-switch-select"
            className="text-[10px] uppercase tracking-[0.2em] text-stone hidden sm:inline"
          >
            Switch Level
          </label>
          <select
            id="floor-switch-select"
            name="floorSwitch"
            value={selectedFloorId}
            onChange={(e) => {
              const nextFloorId = e.target.value;
              setSelectedFloorId(nextFloorId);
              const nextApts = getApartmentsByFloor(nextFloorId);
              if (nextApts[0]) setSelectedApartmentId(nextApts[0].id);
            }}
            className="bg-charcoal-elevated border border-ivory/20 text-ivory text-xs uppercase tracking-[0.16em] px-3 py-2 rounded-sm focus:outline-none focus:border-gold"
          >
            {FLOORS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="relative flex-1 flex flex-col md:block overflow-hidden">
        <div className="relative flex-1 min-h-[260px] md:h-full">
          <WebGLErrorBoundary title="3D Floor View Paused">
            <Canvas
              shadows
              dpr={[1, 2]}
              camera={{ position: [0, 14, 11], fov: 40 }}
              gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
            >
              <color attach="background" args={["#12151a"]} />
              <ambientLight intensity={0.65} />
              <directionalLight
                castShadow
                position={[10, 18, 10]}
                intensity={1.6}
                shadow-mapSize={[1024, 1024]}
              />

              <group>
                <mesh position={[0, -0.05, 0]} receiveShadow>
                  <boxGeometry args={[15.2, 0.1, 11.4]} />
                  <meshStandardMaterial color="#1d2128" roughness={0.85} />
                </mesh>

                <mesh position={[0, 0.14, 0]} receiveShadow>
                  <boxGeometry args={[2.2, 0.28, 9.8]} />
                  <meshStandardMaterial color="#2c313a" roughness={0.65} />
                </mesh>
                <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
                  <boxGeometry args={[1.6, 0.5, 2.2]} />
                  <meshStandardMaterial color="#b3945b" roughness={0.4} metalness={0.5} />
                </mesh>

                {apartments.map((apt) => {
                  const layout = UNIT_LAYOUTS[apt.unitSlot];
                  return (
                    <ApartmentMesh
                      key={apt.id}
                      apartment={apt}
                      position={layout.pos}
                      size={layout.size}
                      balconySide={layout.balcony}
                      isSelected={activeApartment?.id === apt.id}
                      isHovered={hoveredApartmentId === apt.id}
                      onSelect={() => setSelectedApartmentId(apt.id)}
                      onHoverChange={(hovered) =>
                        setHoveredApartmentId(hovered ? apt.id : null)
                      }
                    />
                  );
                })}
              </group>

              <OrbitControls
                enableDamping
                dampingFactor={0.06}
                minDistance={9}
                maxDistance={24}
                minPolarAngle={0.15}
                maxPolarAngle={Math.PI / 2.35}
              />
            </Canvas>
          </WebGLErrorBoundary>

          <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-8 flex flex-wrap gap-2 text-[9px] sm:text-[10px] uppercase tracking-[0.18em]">
            <span className="bg-charcoal/85 border border-ivory/15 px-2.5 py-1 rounded-sm text-ivory/80 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#4f6457]" /> Available
            </span>
            <span className="bg-charcoal/85 border border-ivory/15 px-2.5 py-1 rounded-sm text-ivory/80 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#b58b4c]" /> Reserved
            </span>
            <span className="bg-charcoal/85 border border-ivory/15 px-2.5 py-1 rounded-sm text-ivory/80 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#343942]" /> Sold
            </span>
          </div>
        </div>

        {activeApartment && (
          <div className="shrink-0 p-3 bg-charcoal border-t border-ivory/10 max-h-[46dvh] overflow-y-auto md:border-t-0 md:bg-transparent md:p-0 md:max-h-[calc(100dvh-7rem)] md:absolute md:bottom-6 md:right-6 z-20">
            <ApartmentInfoCard
              apartment={activeApartment}
              onViewApartment={() => {
                setSelectedApartmentId(activeApartment.id);
                setActiveView("apartment");
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}
