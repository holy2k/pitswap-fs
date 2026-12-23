"use client";

import { useEffect, useRef, type ComponentRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

interface CameraRigProps {
  targetCameraPos: [number, number, number];
  targetLookAt: [number, number, number];
  transitionKey: number;
}

export function CameraRig({
  targetCameraPos,
  targetLookAt,
  transitionKey,
}: CameraRigProps) {
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera } = useThree();

  const desiredPosRef = useRef(new THREE.Vector3(...targetCameraPos));
  const desiredTargetRef = useRef(new THREE.Vector3(...targetLookAt));
  const isTransitioningRef = useRef(false);
  const initializedRef = useRef(false);

  useEffect(() => {
    desiredPosRef.current.set(...targetCameraPos);
    desiredTargetRef.current.set(...targetLookAt);

    if (!initializedRef.current) {
      camera.position.copy(desiredPosRef.current);
      if (controlsRef.current) {
        controlsRef.current.target.copy(desiredTargetRef.current);
        controlsRef.current.update();
      }
      initializedRef.current = true;
      isTransitioningRef.current = false;
      return;
    }

    isTransitioningRef.current = true;
  }, [targetCameraPos, targetLookAt, transitionKey, camera]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls || !isTransitioningRef.current) return;

    const dt = Math.min(delta, 0.05);
    const alpha = 1 - Math.exp(-5.5 * dt);

    camera.position.lerp(desiredPosRef.current, alpha);
    controls.target.lerp(desiredTargetRef.current, alpha);
    controls.update();

    const posDist = camera.position.distanceTo(desiredPosRef.current);
    const targetDist = controls.target.distanceTo(desiredTargetRef.current);

    if (posDist < 0.015 && targetDist < 0.015) {
      camera.position.copy(desiredPosRef.current);
      controls.target.copy(desiredTargetRef.current);
      controls.update();
      isTransitioningRef.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      minDistance={1.35}
      maxDistance={9.5}
      minPolarAngle={0.18}
      maxPolarAngle={Math.PI / 2 - 0.04}
      onStart={() => {
        isTransitioningRef.current = false;
      }}
    />
  );
}
