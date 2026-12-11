"use client";

import { useMemo } from "react";
import { Environment, Lightformer } from "@react-three/drei";
import { usePropertyStore } from "@/store/propertyStore";

export function LightingController() {
  const lightingMode = usePropertyStore((s) => s.lightingMode);

  const config = useMemo(() => {
    if (lightingMode === "sunset") {
      return {
        bgColor: "#1d1619",
        fogColor: "#251b1e",
        ambientIntensity: 0.45,
        ambientColor: "#ffd1b3",
        dirIntensity: 2.1,
        dirColor: "#ff9b5e",
        dirPosition: [-22, 16, 18] as [number, number, number],
        hemiSky: "#ffad7a",
        hemiGround: "#1f1a1c",
        hemiIntensity: 0.55,
      };
    }
    if (lightingMode === "night") {
      return {
        bgColor: "#090c12",
        fogColor: "#0c1018",
        ambientIntensity: 0.25,
        ambientColor: "#8fa8d6",
        dirIntensity: 0.75,
        dirColor: "#9db8f0",
        dirPosition: [16, 28, -14] as [number, number, number],
        hemiSky: "#2a3b5c",
        hemiGround: "#0a0c10",
        hemiIntensity: 0.4,
      };
    }
    return {
      bgColor: "#14181f",
      fogColor: "#161b24",
      ambientIntensity: 0.55,
      ambientColor: "#f7f4ec",
      dirIntensity: 2.2,
      dirColor: "#fff4e0",
      dirPosition: [22, 32, 20] as [number, number, number],
      hemiSky: "#dbe6f5",
      hemiGround: "#282c34",
      hemiIntensity: 0.6,
    };
  }, [lightingMode]);

  return (
    <>
      <color attach="background" args={[config.bgColor]} />
      <fog attach="fog" args={[config.fogColor, 38, 95]} />
      <ambientLight intensity={config.ambientIntensity} color={config.ambientColor} />
      <hemisphereLight
        args={[config.hemiSky, config.hemiGround, config.hemiIntensity]}
      />
      <directionalLight
        castShadow
        position={config.dirPosition}
        intensity={config.dirIntensity}
        color={config.dirColor}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={90}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={28}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0005}
      />
      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={lightingMode === "night" ? 0.5 : 2.2}
          color={lightingMode === "sunset" ? "#ffb07a" : "#ffffff"}
          scale={[24, 8, 1]}
          position={[0, 18, -18]}
          rotation={[0.4, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={lightingMode === "night" ? 0.8 : 1.4}
          color="#e8d8b5"
          scale={[18, 6, 1]}
          position={[20, 10, 12]}
          rotation={[0, -Math.PI / 3, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.1}
          color="#9cb4d4"
          scale={12}
          position={[-18, 14, 14]}
          rotation={[0, Math.PI / 3, 0]}
        />
      </Environment>
    </>
  );
}
