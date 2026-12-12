"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { BuildingModel } from "@/components/hero/BuildingModel";
import { LightingController } from "@/components/hero/LightingController";
import { WebGLErrorBoundary } from "@/components/ui/WebGLErrorBoundary";
import { getFloorById } from "@/data/floors";
import { usePropertyStore } from "@/store/propertyStore";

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
    </div>
  );
}
