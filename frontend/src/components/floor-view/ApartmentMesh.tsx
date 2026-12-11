"use client";

import { Html } from "@react-three/drei";
import type { Apartment } from "@/types/property";

interface ApartmentMeshProps {
  apartment: Apartment;
  position: [number, number, number];
  size: [number, number];
  balconySide: "north" | "south" | "east" | "west";
  isSelected: boolean;
  isHovered: boolean;
  onSelect: () => void;
  onHoverChange: (hovered: boolean) => void;
}

export function ApartmentMesh({
  apartment,
  position,
  size,
  balconySide,
  isSelected,
  isHovered,
  onSelect,
  onHoverChange,
}: ApartmentMeshProps) {
  const [w, d] = size;

  const getSlabColor = () => {
    if (apartment.status === "Sold") return isSelected ? "#4c525c" : "#2f343c";
    if (apartment.status === "Reserved") {
      return isSelected || isHovered ? "#b58b4c" : "#786240";
    }
    if (isSelected) return "#c8a96a";
    if (isHovered) return "#99855c";
    return "#3d4d44";
  };

  const getEmissive = () => {
    if (apartment.status === "Sold") return "#000000";
    if (isSelected) return "#c8a96a";
    if (isHovered) return "#7a6640";
    return "#000000";
  };

  const balconyPos: [number, number, number] =
    balconySide === "north"
      ? [0, 0.08, -d / 2 - 0.55]
      : balconySide === "south"
        ? [0, 0.08, d / 2 + 0.55]
        : balconySide === "east"
          ? [w / 2 + 0.55, 0.08, 0]
          : [-w / 2 - 0.55, 0.08, 0];

  const balconyArgs: [number, number, number] =
    balconySide === "north" || balconySide === "south"
      ? [w * 0.72, 0.14, 1.0]
      : [1.0, 0.14, d * 0.72];

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
        onHoverChange(true);
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "auto";
        onHoverChange(false);
      }}
    >
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[w, 0.16, d]} />
        <meshStandardMaterial
          color={getSlabColor()}
          emissive={getEmissive()}
          emissiveIntensity={isSelected ? 0.38 : isHovered ? 0.2 : 0}
          roughness={0.5}
          metalness={0.15}
        />
      </mesh>

      <mesh position={[0, 0.55, -d / 2 + 0.06]} castShadow receiveShadow>
        <boxGeometry args={[w, 0.8, 0.12]} />
        <meshStandardMaterial color="#d8d1c5" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.55, d / 2 - 0.06]} castShadow receiveShadow>
        <boxGeometry args={[w, 0.8, 0.12]} />
        <meshStandardMaterial color="#d8d1c5" roughness={0.6} />
      </mesh>
      <mesh position={[-w / 2 + 0.06, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.12, 0.8, d]} />
        <meshStandardMaterial color="#d8d1c5" roughness={0.6} />
      </mesh>
      <mesh position={[w / 2 - 0.06, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.12, 0.8, d]} />
        <meshStandardMaterial color="#d8d1c5" roughness={0.6} />
      </mesh>

      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[w * 0.6, 0.6, 0.1]} />
        <meshStandardMaterial color="#b9b1a3" roughness={0.65} />
      </mesh>
      <mesh position={[-w * 0.12, 0.45, -d * 0.18]} castShadow receiveShadow>
        <boxGeometry args={[0.1, 0.6, d * 0.36]} />
        <meshStandardMaterial color="#b9b1a3" roughness={0.65} />
      </mesh>

      <mesh position={balconyPos} castShadow receiveShadow>
        <boxGeometry args={balconyArgs} />
        <meshPhysicalMaterial
          color={isSelected ? "#e5c687" : "#89a3b8"}
          transparent
          opacity={0.65}
          roughness={0.15}
          metalness={0.25}
        />
      </mesh>

      <Html position={[0, 1.35, 0]} center distanceFactor={16}>
        <button
          type="button"
          onClick={onSelect}
          className={`px-2.5 py-1 rounded-sm text-[10px] uppercase tracking-[0.2em] border whitespace-nowrap transition-all cursor-pointer ${
            isSelected
              ? "bg-gold text-charcoal border-gold font-semibold shadow-lg"
              : "bg-charcoal/85 text-ivory border-ivory/25 hover:border-gold"
          }`}
        >
          {apartment.unitCode}
        </button>
      </Html>
    </group>
  );
}
