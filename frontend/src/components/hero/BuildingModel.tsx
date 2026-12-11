"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FLOORS } from "@/data/floors";
import { usePropertyStore } from "@/store/propertyStore";

interface TowerProps {
  position: [number, number, number];
  width: number;
  depth: number;
  towerKey: "east" | "west";
}

function ProceduralTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.1, 0.16, 1.4, 8]} />
        <meshStandardMaterial color="#4a3b2c" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.75, 0]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.78, 1]} />
        <meshStandardMaterial color="#3c5442" roughness={0.85} />
      </mesh>
      <mesh position={[0.32, 1.45, 0.2]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.52, 1]} />
        <meshStandardMaterial color="#4b6650" roughness={0.85} />
      </mesh>
      <mesh position={[-0.28, 1.5, -0.22]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.5, 1]} />
        <meshStandardMaterial color="#354b3a" roughness={0.85} />
      </mesh>
    </group>
  );
}

function FloorUnit({
  floorId,
  floorNumber,
  elevationY,
  width,
  depth,
}: {
  floorId: string;
  floorNumber: number;
  elevationY: number;
  width: number;
  depth: number;
}) {
  const selectedFloorId = usePropertyStore((s) => s.selectedFloorId);
  const setSelectedFloorId = usePropertyStore((s) => s.setSelectedFloorId);
  const lightingMode = usePropertyStore((s) => s.lightingMode);
  const isSelected = selectedFloorId === floorId;
  const trimRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    if (!trimRef.current) return;
    if (isSelected) {
      const pulse = 0.75 + Math.sin(clock.getElapsedTime() * 3.2) * 0.25;
      trimRef.current.emissiveIntensity = 1.15 * pulse;
    } else {
      trimRef.current.emissiveIntensity = 0.05;
    }
  });

  const isNight = lightingMode === "night";
  const isSunset = lightingMode === "sunset";
  const windowEmissive = isSelected
    ? "#c8a96a"
    : isNight
      ? "#ffcf87"
      : isSunset
        ? "#e09a5c"
        : "#2c3847";
  const windowEmissiveIntensity = isSelected
    ? 0.65
    : isNight
      ? 0.55 + (floorNumber % 3) * 0.12
      : isSunset
        ? 0.25
        : 0.08;

  return (
    <group
      position={[0, elevationY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        setSelectedFloorId(floorId);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <mesh position={[0, -0.36, 0]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.5, 0.14, depth + 0.5]} />
        <meshStandardMaterial
          ref={trimRef}
          color={isSelected ? "#e0be78" : "#d9d2c5"}
          emissive={isSelected ? "#c8a96a" : "#000000"}
          emissiveIntensity={isSelected ? 1.1 : 0}
          roughness={0.45}
          metalness={isSelected ? 0.45 : 0.12}
        />
      </mesh>

      <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[width - 0.35, 0.66, depth - 0.35]} />
        <meshPhysicalMaterial
          color={isSelected ? "#3a4552" : "#1c2633"}
          emissive={windowEmissive}
          emissiveIntensity={windowEmissiveIntensity}
          roughness={0.14}
          metalness={0.75}
          clearcoat={0.8}
          clearcoatRoughness={0.12}
        />
      </mesh>

      <mesh position={[0, -0.18, depth / 2 + 0.16]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.42, 0.22, 0.06]} />
        <meshPhysicalMaterial
          color={isSelected ? "#e2c483" : "#9db3c7"}
          transparent
          opacity={isSelected ? 0.72 : 0.38}
          roughness={0.1}
          metalness={0.3}
        />
      </mesh>

      <mesh position={[0, -0.18, -(depth / 2 + 0.16)]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.42, 0.22, 0.06]} />
        <meshPhysicalMaterial
          color={isSelected ? "#e2c483" : "#9db3c7"}
          transparent
          opacity={isSelected ? 0.72 : 0.38}
          roughness={0.1}
          metalness={0.3}
        />
      </mesh>

      {[
        [width / 2 - 0.08, 0.02, depth / 2 - 0.08],
        [-(width / 2 - 0.08), 0.02, depth / 2 - 0.08],
        [width / 2 - 0.08, 0.02, -(depth / 2 - 0.08)],
        [-(width / 2 - 0.08), 0.02, -(depth / 2 - 0.08)],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]} castShadow>
          <boxGeometry args={[0.16, 0.76, 0.16]} />
          <meshStandardMaterial
            color={isSelected ? "#e8c87e" : "#b3945b"}
            roughness={0.32}
            metalness={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

function Tower({ position, width, depth }: TowerProps) {
  const topY = 1.8 + 14 * 0.9 + 0.55;

  return (
    <group position={position}>
      {FLOORS.map((floor) => (
        <FloorUnit
          key={floor.id}
          floorId={floor.id}
          floorNumber={floor.floorNumber}
          elevationY={floor.elevationY}
          width={width}
          depth={depth}
        />
      ))}

      <group position={[0, topY, 0]}>
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[width + 0.4, 0.25, depth + 0.4]} />
          <meshStandardMaterial color="#cfc6b8" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.18, 0]} receiveShadow>
          <boxGeometry args={[width - 1.1, 0.08, depth - 1.1]} />
          <meshPhysicalMaterial
            color="#2b6e82"
            roughness={0.08}
            metalness={0.2}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, 0.58, 0]} castShadow>
          <boxGeometry args={[width - 0.8, 0.08, depth - 0.8]} />
          <meshStandardMaterial color="#9c7e47" roughness={0.35} metalness={0.75} />
        </mesh>
        {[
          [width / 2 - 0.5, 0.35, depth / 2 - 0.5],
          [-(width / 2 - 0.5), 0.35, depth / 2 - 0.5],
          [width / 2 - 0.5, 0.35, -(depth / 2 - 0.5)],
          [-(width / 2 - 0.5), 0.35, -(depth / 2 - 0.5)],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]} castShadow>
            <boxGeometry args={[0.14, 0.55, 0.14]} />
            <meshStandardMaterial color="#b5955a" roughness={0.35} metalness={0.8} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export function BuildingModel() {
  const trees = useMemo(
    () => [
      { pos: [-11.5, 0, 7.5] as [number, number, number], scale: 1.15 },
      { pos: [-13.2, 0, 2.2] as [number, number, number], scale: 0.95 },
      { pos: [-12.0, 0, -4.5] as [number, number, number], scale: 1.2 },
      { pos: [11.8, 0, 7.0] as [number, number, number], scale: 1.1 },
      { pos: [13.5, 0, 1.0] as [number, number, number], scale: 1.0 },
      { pos: [12.2, 0, -5.2] as [number, number, number], scale: 1.25 },
      { pos: [-7.5, 0, -9.2] as [number, number, number], scale: 1.05 },
      { pos: [7.8, 0, -9.0] as [number, number, number], scale: 1.1 },
      { pos: [0, 0, -10.5] as [number, number, number], scale: 1.3 },
    ],
    []
  );

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#181b20" roughness={0.95} />
      </mesh>

      <mesh position={[0, 0.04, 0]} receiveShadow>
        <boxGeometry args={[28, 0.08, 22]} />
        <meshStandardMaterial color="#2a2d33" roughness={0.82} />
      </mesh>

      <mesh position={[0, 0.09, 7.8]} receiveShadow>
        <boxGeometry args={[22, 0.04, 3.2]} />
        <meshStandardMaterial color="#21242a" roughness={0.75} />
      </mesh>

      <mesh position={[0, 0.09, 4.8]} receiveShadow>
        <boxGeometry args={[6.4, 0.04, 2.4]} />
        <meshPhysicalMaterial
          color="#1e4959"
          roughness={0.08}
          metalness={0.25}
          clearcoat={1}
        />
      </mesh>

      <mesh position={[-9.5, 0.06, 1.5]} receiveShadow>
        <boxGeometry args={[4.8, 0.12, 13]} />
        <meshStandardMaterial color="#324438" roughness={0.95} />
      </mesh>
      <mesh position={[9.5, 0.06, 1.5]} receiveShadow>
        <boxGeometry args={[4.8, 0.12, 13]} />
        <meshStandardMaterial color="#324438" roughness={0.95} />
      </mesh>

      <group position={[0, 0.72, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[15.5, 1.35, 7.2]} />
          <meshStandardMaterial color="#c8bfb0" roughness={0.62} />
        </mesh>
        <mesh position={[0, -0.05, 3.65]} castShadow>
          <boxGeometry args={[6.5, 1.1, 0.15]} />
          <meshPhysicalMaterial
            color="#20303d"
            emissive="#f5d293"
            emissiveIntensity={0.35}
            roughness={0.12}
            metalness={0.6}
          />
        </mesh>
        <mesh position={[0, 0.68, 4.3]} castShadow receiveShadow>
          <boxGeometry args={[7.4, 0.12, 1.7]} />
          <meshStandardMaterial color="#b3945b" roughness={0.3} metalness={0.75} />
        </mesh>
      </group>

      <Tower position={[-4.2, 0, -0.5]} width={5.2} depth={4.8} towerKey="east" />
      <Tower position={[4.2, 0, 0.6]} width={5.2} depth={4.8} towerKey="west" />

      {trees.map((tree, idx) => (
        <ProceduralTree key={idx} position={tree.pos} scale={tree.scale} />
      ))}
    </group>
  );
}
