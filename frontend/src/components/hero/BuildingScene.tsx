"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { Moon, RotateCcw, Sun, Sunset } from "lucide-react";
import { BuildingModel } from "@/components/hero/BuildingModel";
import { LightingController } from "@/components/hero/LightingController";
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary";
import { getFloorById } from "@/data/floors";
import { usePropertyStore } from "@/store/propertyStore";
import type { LightingMode } from "@/types/property";

const DEFAULT_CAMERA_POS = new THREE.Vector3(21, 13, 24);
const DEFAULT_TARGET = new THREE.Vector3(0, 7.2, 0);

function CameraRig({
  controlsRef,
}: {
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const selectedFloorId = usePropertyStore((s) => s.selectedFloorId);
  const cameraResetTrigger = usePropertyStore((s) => s.cameraResetTrigger);
  const desiredTarget = useRef(DEFAULT_TARGET.clone());
  const isResetting = useRef(false);

  useEffect(() => {
    const floor = getFloorById(selectedFloorId);
    desiredTarget.current.set(0, floor.elevationY, 0);
  }, [selectedFloorId]);

  useEffect(() => {
    if (cameraResetTrigger === 0) return;
    isResetting.current = true;
    desiredTarget.current.copy(DEFAULT_TARGET);
  }, [cameraResetTrigger]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const step = 1 - Math.exp(-4.5 * delta);
    controls.target.lerp(desiredTarget.current, step);
    if (isResetting.current) {
      camera.position.lerp(DEFAULT_CAMERA_POS, step);
      if (camera.position.distanceTo(DEFAULT_CAMERA_POS) < 0.08) {
        isResetting.current = false;
      }
    }
    controls.update();
  });

  return null;
}

export function BuildingScene() {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const triggerCameraReset = usePropertyStore((s) => s.triggerCameraReset);
  const lightingMode = usePropertyStore((s) => s.lightingMode);
  const setLightingMode = usePropertyStore((s) => s.setLightingMode);

  const modes: { id: LightingMode; label: string; icon: typeof Sun }[] = [
    { id: "day", label: "Day", icon: Sun },
    { id: "sunset", label: "Sunset", icon: Sunset },
    { id: "night", label: "Night", icon: Moon },
  ];

  return (
    <div className="relative h-full w-full">
      <WebGLErrorBoundary
        title="Aurelle 3D Model Paused"
        description="Your browser paused WebGL rendering. Close extra 3D tabs and retry, or continue exploring floors, SVG plans, and bookings."
      >
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [21, 13, 24], fov: 42, near: 0.5, far: 160 }}
          gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
            });
          }}
        >
          <LightingController />
          <BuildingModel />
          <OrbitControls
            ref={controlsRef}
            enableDamping
            dampingFactor={0.06}
            enablePan={false}
            minDistance={12}
            maxDistance={46}
            minPolarAngle={0.22}
            maxPolarAngle={Math.PI / 2.12}
            target={[0, 7.2, 0]}
          />
          <CameraRig controlsRef={controlsRef} />
        </Canvas>
      </WebGLErrorBoundary>

      <div className="absolute top-24 right-3 z-30 flex md:hidden items-center gap-1.5">
        <button
          type="button"
          aria-label="Reset camera"
          onClick={triggerCameraReset}
          className="inline-flex items-center justify-center rounded-sm border border-ivory/20 bg-charcoal/85 p-2 text-ivory/85 backdrop-blur-md hover:border-gold hover:text-gold transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <div className="inline-flex items-center rounded-sm border border-ivory/20 bg-charcoal/85 p-0.5 backdrop-blur-md">
          {modes.map((m) => {
            const Icon = m.icon;
            const active = lightingMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                aria-label={m.label}
                onClick={() => setLightingMode(m.id)}
                className={`p-1.5 rounded-sm transition-colors cursor-pointer ${
                  active ? "bg-gold text-charcoal" : "text-ivory/80"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </button>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-4 left-4 lg:left-6 z-30 hidden md:flex items-center gap-2">
        <button
          type="button"
          onClick={triggerCameraReset}
          className="inline-flex items-center gap-2 rounded-sm border border-ivory/20 bg-charcoal/80 px-3.5 py-2 text-[10px] uppercase tracking-[0.22em] text-ivory/85 backdrop-blur-md hover:border-gold hover:text-gold transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Camera
        </button>

        <div className="inline-flex items-center rounded-sm border border-ivory/20 bg-charcoal/80 p-0.5 backdrop-blur-md">
          {modes.map((m) => {
            const Icon = m.icon;
            const active = lightingMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setLightingMode(m.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] rounded-sm transition-colors cursor-pointer ${
                  active
                    ? "bg-gold text-charcoal font-semibold"
                    : "text-ivory/80 hover:text-gold"
                }`}
              >
                <Icon className="w-3 h-3" />
                {m.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
