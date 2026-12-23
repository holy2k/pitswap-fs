"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import type { CarPartDefinition, PartId } from "@/data/carParts";

const NOOP_RAYCAST: THREE.Object3D["raycast"] = () => null;
const HIGHLIGHT_EV = new THREE.Color("#ff5500");
const HIGHLIGHT_DV = new THREE.Color("#00d4ff");

interface StoredMatState {
  colorHex: number;
  opacity: number;
  transparent: boolean;
  depthWrite: boolean;
  wireframe: boolean;
  emissiveHex: number;
  emissiveIntensity: number;
}

interface SymChildEntry {
  object: THREE.Object3D;
  baseX: number;
  side: number;
}

interface MaterialEntry {
  material: THREE.MeshStandardMaterial;
  orig: StoredMatState;
}

interface CarPartGroupProps {
  part: CarPartDefinition;
  listingCount: number;
  isHovered: boolean;
  isSelected: boolean;
  isXRayGhost: boolean;
  onHoverChange: (partId: PartId | null) => void;
  onPartInteract: (partId: PartId, isTouch: boolean) => void;
  children: ReactNode;
}

export function CarPartGroup({
  part,
  listingCount,
  isHovered,
  isSelected,
  isXRayGhost,
  onHoverChange,
  onPartInteract,
  children,
}: CarPartGroupProps) {
  const groupRef = useRef<THREE.Group>(null);
  const explodeProgressRef = useRef(0);
  const glowProgressRef = useRef(0);
  const isPointerOverSelfRef = useRef(false);

  const materialsRef = useRef<MaterialEntry[]>([]);
  const meshesRef = useRef<THREE.Mesh[]>([]);
  const symChildrenRef = useRef<SymChildEntry[]>([]);
  const activeStateRef = useRef(false);
  const ghostStateRef = useRef(isXRayGhost);

  useEffect(() => {
    activeStateRef.current = !isXRayGhost && (isHovered || isSelected);
    ghostStateRef.current = isXRayGhost;
  }, [isXRayGhost, isHovered, isSelected]);

  // İlk mount sırasında her mesh materyalini klonla ve orijinal değerleri sakla
  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    const meshes: THREE.Mesh[] = [];
    const mats: MaterialEntry[] = [];
    const clonedToDispose: THREE.Material[] = [];

    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        meshes.push(obj);
        if (obj.material instanceof THREE.MeshStandardMaterial) {
          const cloned = obj.material.clone();
          obj.material = cloned;
          clonedToDispose.push(cloned);
          mats.push({
            material: cloned,
            orig: {
              colorHex: cloned.color.getHex(),
              opacity: cloned.opacity,
              transparent: cloned.transparent,
              depthWrite: cloned.depthWrite,
              wireframe: cloned.wireframe,
              emissiveHex: cloned.emissive.getHex(),
              emissiveIntensity: cloned.emissiveIntensity,
            },
          });
        }
      }
    });

    const symEntries: SymChildEntry[] = [];
    group.traverse((child) => {
      if (child === group) return;
      const side = child.userData?.symSide;
      if (typeof side === "number" && side !== 0) {
        symEntries.push({
          object: child,
          baseX: child.position.x,
          side,
        });
      }
    });

    meshesRef.current = meshes;
    materialsRef.current = mats;
    symChildrenRef.current = symEntries;

    return () => {
      clonedToDispose.forEach((m) => m.dispose());
      if (isPointerOverSelfRef.current) {
        document.body.style.cursor = "auto";
        isPointerOverSelfRef.current = false;
      }
    };
  }, []);

  // X-Ray Ghost modu & Raycast engellemesini kapatma
  useEffect(() => {
    const meshes = meshesRef.current;
    const mats = materialsRef.current;

    if (isXRayGhost) {
      meshes.forEach((mesh) => {
        mesh.raycast = NOOP_RAYCAST;
      });
      mats.forEach(({ material }) => {
        material.transparent = true;
        material.opacity = 0.12;
        material.depthWrite = false;
        material.wireframe = true;
        material.emissiveIntensity = 0;
        material.color.setHex(0x64748b);
        material.needsUpdate = true;
      });
      if (isPointerOverSelfRef.current) {
        document.body.style.cursor = "auto";
        isPointerOverSelfRef.current = false;
      }
    } else {
      meshes.forEach((mesh) => {
        mesh.raycast = THREE.Mesh.prototype.raycast;
      });
      mats.forEach(({ material, orig }) => {
        material.transparent = orig.transparent;
        material.opacity = orig.opacity;
        material.depthWrite = orig.depthWrite;
        material.wireframe = orig.wireframe;
        material.color.setHex(orig.colorHex);
        material.emissive.setHex(orig.emissiveHex);
        material.emissiveIntensity = orig.emissiveIntensity;
        material.needsUpdate = true;
      });
    }
  }, [isXRayGhost]);

  // 60fps ref tabanlı patlatılmış görünüm & emissive vurgulama (React re-render yok)
  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);
    const lerpFactor = 1 - Math.exp(-9.0 * dt);
    const targetProgress = activeStateRef.current ? 1 : 0;

    if (
      Math.abs(explodeProgressRef.current - targetProgress) > 0.0005 ||
      explodeProgressRef.current !== targetProgress
    ) {
      explodeProgressRef.current = THREE.MathUtils.lerp(
        explodeProgressRef.current,
        targetProgress,
        lerpFactor
      );
      if (Math.abs(explodeProgressRef.current - targetProgress) < 0.001) {
        explodeProgressRef.current = targetProgress;
      }

      const p = explodeProgressRef.current;
      group.position.set(
        part.explodeOffset[0] * p,
        part.explodeOffset[1] * p,
        part.explodeOffset[2] * p
      );

      if (part.symmetricExplodeX && symChildrenRef.current.length > 0) {
        const symDist = part.symmetricExplodeX * p;
        for (let i = 0; i < symChildrenRef.current.length; i++) {
          const entry = symChildrenRef.current[i];
          entry.object.position.x = entry.baseX + entry.side * symDist;
        }
      }
    }

    if (!ghostStateRef.current) {
      const prevGlow = glowProgressRef.current;
      if (Math.abs(prevGlow - targetProgress) > 0.001) {
        glowProgressRef.current = THREE.MathUtils.lerp(
          prevGlow,
          targetProgress,
          lerpFactor
        );
        if (Math.abs(glowProgressRef.current - targetProgress) < 0.002) {
          glowProgressRef.current = targetProgress;
        }

        const g = glowProgressRef.current;
        const accent = part.isDV ? HIGHLIGHT_DV : HIGHLIGHT_EV;
        const mats = materialsRef.current;
        for (let i = 0; i < mats.length; i++) {
          const { material, orig } = mats[i];
          // Eğer parça kendi parlak LED/ekran emissive'ine sahipse orijinal rengi koru
          if (orig.emissiveIntensity >= 0.45) {
            material.emissiveIntensity = orig.emissiveIntensity + g * 0.35;
          } else {
            material.emissive.setHex(orig.emissiveHex).lerp(accent, g);
            material.emissiveIntensity = THREE.MathUtils.lerp(
              orig.emissiveIntensity,
              0.38,
              g
            );
          }
        }
      }
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (isXRayGhost || e.pointerType === "touch") return;
    e.stopPropagation();
    isPointerOverSelfRef.current = true;
    document.body.style.cursor = "pointer";
    onHoverChange(part.id);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    if (isXRayGhost || e.pointerType === "touch") return;
    e.stopPropagation();
    isPointerOverSelfRef.current = false;
    document.body.style.cursor = "auto";
    onHoverChange(null);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (isXRayGhost) return;
    e.stopPropagation();
    const pointerType =
      "pointerType" in e.nativeEvent ? e.nativeEvent.pointerType : "mouse";
    onPartInteract(part.id, pointerType === "touch");
  };

  const showBadge = !isXRayGhost && (isHovered || isSelected);

  return (
    <group
      ref={groupRef}
      name={part.meshName}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onClick={handleClick}
    >
      {children}

      {showBadge && (
        <Html
          position={part.badgeOffset}
          center
          distanceFactor={5.8}
          zIndexRange={[30, 0]}
          style={{ pointerEvents: "none" }}
        >
          <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-white/15 bg-[#0c1018]/92 px-3 py-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.65)] backdrop-blur-md">
            <div className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-slate-100">
              <span
                className={`h-2 w-2 rounded-full ${
                  part.isDV
                    ? "bg-[#00d4ff] shadow-[0_0_8px_#00d4ff]"
                    : "bg-[#ff5500] shadow-[0_0_8px_#ff5500]"
                }`}
              />
              <span>{part.name}</span>
              <span className="text-slate-500">—</span>
              <span
                className={`font-mono-tech font-semibold ${
                  part.isDV ? "text-[#38e1ff]" : "text-[#ff7a33]"
                }`}
              >
                {listingCount} İlan
              </span>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
