"use client";

import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Grid,
  Lightformer,
} from "@react-three/drei";
import * as THREE from "three";
import type { PartId, ZoneId } from "@/data/carParts";
import { CameraRig } from "./CameraRig";
import { FormulaStudentCar } from "./FormulaStudentCar";

interface CarSceneProps {
  activeZone: ZoneId;
  manualXRay: boolean;
  dvEnabled: boolean;
  hoveredPartId: PartId | null;
  selectedPartId: PartId | null;
  listingCounts: Partial<Record<PartId, number>>;
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
  transitionKey: number;
  onHoverChange: (partId: PartId | null) => void;
  onPartInteract: (partId: PartId, isTouch: boolean) => void;
  onClearSelection: () => void;
}

export default function CarScene({
  activeZone,
  manualXRay,
  dvEnabled,
  hoveredPartId,
  selectedPartId,
  listingCounts,
  cameraPos,
  cameraTarget,
  transitionKey,
  onHoverChange,
  onPartInteract,
  onClearSelection,
}: CarSceneProps) {
  return (
    <div className="relative h-full w-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [4.6, 2.25, 4.3], fov: 36, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
        onPointerMissed={() => {
          onClearSelection();
        }}
      >
        <color attach="background" args={["#0a0c10"]} />
        <fog attach="fog" args={["#0a0c10", 9, 20]} />

        {/* Prosedürel Stüdyo Aydınlatması (dış HDR indirmesi yok) */}
        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={2.4}
            position={[0, 6, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[10, 4, 1]}
            color="#e2e8f0"
          />
          <Lightformer
            form="rect"
            intensity={1.7}
            position={[-6, 3, -4]}
            rotation={[0, Math.PI / 4, 0]}
            scale={[8, 2.5, 1]}
            color="#93c5fd"
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            position={[6, 2.5, 4]}
            rotation={[0, -Math.PI * 0.75, 0]}
            scale={[7, 2.2, 1]}
            color="#fdba74"
          />
        </Environment>

        <hemisphereLight args={["#cbd5e1", "#0f172a", 0.55]} />

        {/* Ana anahtar ışığı */}
        <directionalLight
          position={[5, 8, 5]}
          intensity={2.1}
          color="#f8fafc"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-near={1}
          shadow-camera-far={22}
          shadow-camera-left={-3.5}
          shadow-camera-right={3.5}
          shadow-camera-top={3.5}
          shadow-camera-bottom={-3.5}
          shadow-bias={-0.0004}
        />

        {/* Soğuk arka-sol kenar (rim) ışığı */}
        <directionalLight
          position={[-5.5, 3.2, -4.5]}
          intensity={1.25}
          color="#60a5fa"
        />

        {/* Sıcak motorsport ön-sağ kenar ışığı */}
        <directionalLight
          position={[4.5, 2.0, -3.5]}
          intensity={0.75}
          color="#ff6a1a"
        />

        {/* Formula Student EV Aracı */}
        <FormulaStudentCar
          activeZone={activeZone}
          manualXRay={manualXRay}
          dvEnabled={dvEnabled}
          hoveredPartId={hoveredPartId}
          selectedPartId={selectedPartId}
          listingCounts={listingCounts}
          onHoverChange={onHoverChange}
          onPartInteract={onPartInteract}
        />

        {/* Mühendislik Stüdyo Zemin Izgarası */}
        <Grid
          position={[0, 0.002, 0]}
          args={[24, 24]}
          cellSize={0.5}
          cellThickness={0.55}
          cellColor="#1e293b"
          sectionSize={2}
          sectionThickness={1.0}
          sectionColor="#334155"
          fadeDistance={14}
          fadeStrength={1.2}
          infiniteGrid
        />

        <ContactShadows
          position={[0, 0.001, 0]}
          opacity={0.62}
          scale={7.5}
          blur={2.1}
          far={2.6}
          color="#020617"
        />

        <CameraRig
          targetCameraPos={cameraPos}
          targetLookAt={cameraTarget}
          transitionKey={transitionKey}
        />
      </Canvas>
    </div>
  );
}
