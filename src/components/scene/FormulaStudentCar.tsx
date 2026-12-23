"use client";

import { useMemo } from "react";
import * as THREE from "three";
import {
  PARTS_BY_ID,
  type CarPartDefinition,
  type PartId,
  type ZoneId,
} from "@/data/carParts";
import { CarPartGroup } from "./CarPartGroup";

interface FormulaStudentCarProps {
  activeZone: ZoneId;
  manualXRay: boolean;
  dvEnabled: boolean;
  hoveredPartId: PartId | null;
  selectedPartId: PartId | null;
  listingCounts: Partial<Record<PartId, number>>;
  onHoverChange: (partId: PartId | null) => void;
  onPartInteract: (partId: PartId, isTouch: boolean) => void;
}

const MAT = {
  carbonBody: { color: "#1d222c", roughness: 0.68, metalness: 0.28 },
  carbonDark: { color: "#13171f", roughness: 0.78, metalness: 0.22 },
  carbonClay: { color: "#272e3a", roughness: 0.64, metalness: 0.2 },
  alu: { color: "#9aa5b4", roughness: 0.28, metalness: 0.82 },
  steel: { color: "#64748b", roughness: 0.34, metalness: 0.78 },
  tire: { color: "#111317", roughness: 0.92, metalness: 0.04 },
  rim: { color: "#1e2430", roughness: 0.36, metalness: 0.74 },
  accentOrange: { color: "#ff5500", roughness: 0.38, metalness: 0.35 },
  hvCable: { color: "#ff6200", roughness: 0.45, metalness: 0.1 },
  goldOhlins: { color: "#d4a017", roughness: 0.26, metalness: 0.84 },
  copper: { color: "#b87333", roughness: 0.32, metalness: 0.86 },
  pcbGreen: { color: "#14532d", roughness: 0.55, metalness: 0.25 },
  dvBody: { color: "#16202e", roughness: 0.42, metalness: 0.55 },
  dvAccent: {
    color: "#00d4ff",
    emissive: "#00d4ff",
    emissiveIntensity: 0.95,
    roughness: 0.2,
    metalness: 0.1,
  },
  tsalGreen: {
    color: "#22c55e",
    emissive: "#22c55e",
    emissiveIntensity: 1.05,
    roughness: 0.2,
    metalness: 0.1,
  },
  estopRed: { color: "#dc2626", roughness: 0.4, metalness: 0.2 },
};

function WheelUnit({
  position,
  width,
  isRight,
}: {
  position: [number, number, number];
  width: number;
  isRight: boolean;
}) {
  const spokeAngles = [0, 36, 72, 108, 144];
  const outerOffset = isRight ? width * 0.4 : -width * 0.4;

  return (
    <group position={position}>
      {/* Ana slick lastik */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.23, 0.23, width, 32]} />
        <meshStandardMaterial {...MAT.tire} />
      </mesh>
      {/* Yanak pahları */}
      <mesh
        position={[isRight ? width * 0.48 : -width * 0.48, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <torusGeometry args={[0.205, 0.022, 10, 28]} />
        <meshStandardMaterial color="#181b20" roughness={0.85} metalness={0.05} />
      </mesh>
      <mesh
        position={[isRight ? -width * 0.48 : width * 0.48, 0, 0]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <torusGeometry args={[0.205, 0.022, 10, 28]} />
        <meshStandardMaterial color="#181b20" roughness={0.85} metalness={0.05} />
      </mesh>
      {/* Jant çemberi */}
      <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.145, 0.145, width * 0.92, 24]} />
        <meshStandardMaterial {...MAT.rim} />
      </mesh>
      {/* 10 kollu jant merkezi */}
      <group position={[outerOffset, 0, 0]}>
        {spokeAngles.map((deg) => (
          <mesh
            key={deg}
            rotation={[deg * (Math.PI / 180), 0, 0]}
            castShadow
          >
            <boxGeometry args={[0.022, 0.27, 0.018]} />
            <meshStandardMaterial color="#2b3444" roughness={0.32} metalness={0.78} />
          </mesh>
        ))}
        {/* Centerlock somun */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.032, 0.036, 0.04, 6]} />
          <meshStandardMaterial {...MAT.accentOrange} />
        </mesh>
        {/* Jant iç çember vurgusu */}
        <mesh rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.132, 0.005, 8, 28]} />
          <meshStandardMaterial color="#ff5500" roughness={0.45} metalness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

function WishboneCorner({
  side,
  zPos,
}: {
  side: -1 | 1;
  zPos: number;
}) {
  const isFront = zPos > 0;
  const innerZ1 = zPos + (isFront ? 0.14 : -0.14);
  const innerZ2 = zPos - (isFront ? 0.16 : -0.16);
  const xInner = side * 0.22;
  const xOuter = side * 0.56;

  return (
    <group>
      {/* Alt A-kol ön */}
      <TubeSegment
        start={[xInner, 0.16, innerZ1]}
        end={[xOuter, 0.165, zPos]}
        radius={0.01}
        color="#334155"
      />
      {/* Alt A-kol arka */}
      <TubeSegment
        start={[xInner, 0.16, innerZ2]}
        end={[xOuter, 0.165, zPos]}
        radius={0.01}
        color="#334155"
      />
      {/* Üst A-kol ön */}
      <TubeSegment
        start={[xInner, 0.32, innerZ1 - (isFront ? 0.03 : -0.03)]}
        end={[xOuter, 0.295, zPos]}
        radius={0.0095}
        color="#475569"
      />
      {/* Üst A-kol arka */}
      <TubeSegment
        start={[xInner, 0.32, innerZ2 + (isFront ? 0.02 : -0.02)]}
        end={[xOuter, 0.295, zPos]}
        radius={0.0095}
        color="#475569"
      />
      {/* Pushrod */}
      <TubeSegment
        start={[xInner + side * 0.02, 0.44, zPos - (isFront ? 0.04 : -0.04)]}
        end={[xOuter - side * 0.06, 0.18, zPos]}
        radius={0.0085}
        color="#94a3b8"
      />
    </group>
  );
}

function TubeSegment({
  start,
  end,
  radius = 0.012,
  color = "#64748b",
  roughness = 0.35,
  metalness = 0.78,
}: {
  start: [number, number, number];
  end: [number, number, number];
  radius?: number;
  color?: string;
  roughness?: number;
  metalness?: number;
}) {
  const [sx, sy, sz] = start;
  const [ex, ey, ez] = end;

  const { pos, quat, len } = useMemo(() => {
    const a = new THREE.Vector3(sx, sy, sz);
    const b = new THREE.Vector3(ex, ey, ez);
    const dir = new THREE.Vector3().subVectors(b, a);
    const length = dir.length();
    const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    return { pos: mid, quat: q, len: length };
  }, [sx, sy, sz, ex, ey, ez]);

  return (
    <mesh position={pos} quaternion={quat} castShadow>
      <cylinderGeometry args={[radius, radius, len, 10]} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
      />
    </mesh>
  );
}

export function FormulaStudentCar({
  activeZone,
  manualXRay,
  dvEnabled,
  hoveredPartId,
  selectedPartId,
  listingCounts,
  onHoverChange,
  onPartInteract,
}: FormulaStudentCarProps) {
  const autoXRayZone = activeZone === "powertrain" || activeZone === "chassis";
  const effectiveXRay = manualXRay || autoXRayZone;

  const isPartGhosted = (part: CarPartDefinition) => {
    if (part.isExteriorShell) return effectiveXRay;
    if (part.ghostInPowertrain) {
      return manualXRay || activeZone === "powertrain";
    }
    return false;
  };

  const renderGroup = (partId: PartId, children: React.ReactNode) => {
    const part = PARTS_BY_ID[partId];
    return (
      <CarPartGroup
        part={part}
        listingCount={listingCounts[partId] ?? 0}
        isHovered={hoveredPartId === partId}
        isSelected={selectedPartId === partId}
        isXRayGhost={isPartGhosted(part)}
        onHoverChange={onHoverChange}
        onPartInteract={onPartInteract}
      >
        {children}
      </CarPartGroup>
    );
  };

  return (
    <group position={[0, 0, 0]}>
      {/* Zemin altı ince referans gölge tabanı */}
      {/* ===================== 1. DIŞ KAPLAMA & AERO ===================== */}

      {/* Ön Kanat */}
      {renderGroup(
        "front_wing",
        <group>
          {/* Ana profil */}
          <mesh position={[0, 0.1, 1.32]} castShadow receiveShadow>
            <boxGeometry args={[1.38, 0.022, 0.24]} />
            <meshStandardMaterial {...MAT.carbonBody} />
          </mesh>
          {/* İkinci flap */}
          <mesh
            position={[0, 0.155, 1.24]}
            rotation={[0.28, 0, 0]}
            castShadow
          >
            <boxGeometry args={[1.34, 0.018, 0.11]} />
            <meshStandardMaterial {...MAT.carbonClay} />
          </mesh>
          {/* Üst Gurney / 3. eleman (sol/sağ) */}
          <mesh
            position={[-0.4, 0.21, 1.2]}
            rotation={[0.42, 0, 0]}
            castShadow
          >
            <boxGeometry args={[0.52, 0.015, 0.085]} />
            <meshStandardMaterial {...MAT.carbonDark} />
          </mesh>
          <mesh
            position={[0.4, 0.21, 1.2]}
            rotation={[0.42, 0, 0]}
            castShadow
          >
            <boxGeometry args={[0.52, 0.015, 0.085]} />
            <meshStandardMaterial {...MAT.carbonDark} />
          </mesh>
          {/* Endplate sol / sağ */}
          {([-1, 1] as const).map((s) => (
            <group key={s} position={[s * 0.695, 0.19, 1.27]}>
              <mesh castShadow>
                <boxGeometry args={[0.018, 0.22, 0.34]} />
                <meshStandardMaterial {...MAT.carbonDark} />
              </mesh>
              <mesh position={[s * 0.008, 0.08, 0.02]}>
                <boxGeometry args={[0.006, 0.022, 0.28]} />
                <meshStandardMaterial {...MAT.accentOrange} />
              </mesh>
              {/* Alt ayaklık */}
              <mesh position={[0, -0.1, 0]}>
                <boxGeometry args={[0.04, 0.012, 0.32]} />
                <meshStandardMaterial {...MAT.carbonClay} />
              </mesh>
            </group>
          ))}
          {/* Askı dikmeleri */}
          {([-0.14, 0.14] as const).map((x) => (
            <mesh key={x} position={[x, 0.21, 1.26]} castShadow>
              <boxGeometry args={[0.016, 0.2, 0.08]} />
              <meshStandardMaterial {...MAT.alu} />
            </mesh>
          ))}
        </group>
      )}

      {/* Burun Konisi */}
      {renderGroup(
        "nose_cone",
        <group>
          {/* Eğimli ana burun kabuğu */}
          <mesh
            position={[0, 0.33, 1.07]}
            rotation={[0.26, 0, 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.38, 0.2, 0.48]} />
            <meshStandardMaterial {...MAT.carbonBody} />
          </mesh>
          {/* Ön darbe emici (IA) ucu */}
          <mesh
            position={[0, 0.255, 1.33]}
            rotation={[0.15, 0, 0]}
            castShadow
          >
            <boxGeometry args={[0.26, 0.12, 0.14]} />
            <meshStandardMaterial {...MAT.carbonDark} />
          </mesh>
          {/* Üst aero şerit */}
          <mesh position={[0, 0.425, 1.03]} rotation={[0.26, 0, 0]}>
            <boxGeometry args={[0.08, 0.012, 0.36]} />
            <meshStandardMaterial {...MAT.accentOrange} />
          </mesh>
          {/* İnce yan kavisler */}
          {([-1, 1] as const).map((s) => (
            <mesh
              key={s}
              position={[s * 0.2, 0.31, 1.0]}
              rotation={[0.26, 0, s * 0.18]}
              castShadow
            >
              <boxGeometry args={[0.03, 0.16, 0.42]} />
              <meshStandardMaterial {...MAT.carbonClay} />
            </mesh>
          ))}
        </group>
      )}

      {/* Sidepodlar (Simetrik X ekseninde dışa patlar) */}
      {renderGroup(
        "sidepods",
        <group>
          {([-1, 1] as const).map((s) => (
            <group key={s} userData={{ symSide: s }}>
              {/* Ana sidepod gövde */}
              <mesh
                position={[s * 0.39, 0.26, -0.08]}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[0.24, 0.28, 0.86]} />
                <meshStandardMaterial {...MAT.carbonBody} />
              </mesh>
              {/* Ön radyatör ağzı çerçevesi */}
              <mesh position={[s * 0.39, 0.26, 0.355]} castShadow>
                <boxGeometry args={[0.22, 0.24, 0.03]} />
                <meshStandardMaterial {...MAT.carbonDark} />
              </mesh>
              {/* Radyatör iç koyuluk */}
              <mesh position={[s * 0.39, 0.26, 0.365]}>
                <boxGeometry args={[0.17, 0.19, 0.02]} />
                <meshStandardMaterial color="#090b0f" roughness={0.95} metalness={0.1} />
              </mesh>
              {/* Üst omuz eğimi */}
              <mesh
                position={[s * 0.38, 0.405, -0.11]}
                rotation={[-0.12, 0, s * -0.18]}
                castShadow
              >
                <boxGeometry args={[0.21, 0.035, 0.78]} />
                <meshStandardMaterial {...MAT.carbonClay} />
              </mesh>
              {/* Motorsport vurgu çizgisi */}
              <mesh position={[s * 0.512, 0.31, -0.08]}>
                <boxGeometry args={[0.008, 0.03, 0.74]} />
                <meshStandardMaterial {...MAT.accentOrange} />
              </mesh>
              {/* Taban altı kanat (Floor edge) */}
              <mesh position={[s * 0.42, 0.095, -0.06]} castShadow receiveShadow>
                <boxGeometry args={[0.3, 0.018, 0.92]} />
                <meshStandardMaterial {...MAT.carbonDark} />
              </mesh>
              {/* Bargeboard kanatçık */}
              <mesh
                position={[s * 0.42, 0.24, 0.43]}
                rotation={[0, s * 0.22, 0]}
                castShadow
              >
                <boxGeometry args={[0.016, 0.26, 0.18]} />
                <meshStandardMaterial {...MAT.carbonDark} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* Difüzör */}
      {renderGroup(
        "diffuser",
        <group>
          {/* Ana taban rampası */}
          <mesh
            position={[0, 0.15, -0.94]}
            rotation={[0.24, 0, 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.88, 0.02, 0.52]} />
            <meshStandardMaterial {...MAT.carbonDark} />
          </mesh>
          {/* 4 adet venturi strake */}
          {([-0.36, -0.12, 0.12, 0.36] as const).map((x) => (
            <mesh key={x} position={[x, 0.135, -0.96]} castShadow>
              <boxGeometry args={[0.016, 0.16, 0.46]} />
              <meshStandardMaterial {...MAT.carbonClay} />
            </mesh>
          ))}
          {/* Yan duvarlar */}
          {([-0.44, 0.44] as const).map((x) => (
            <mesh key={x} position={[x, 0.15, -0.94]} castShadow>
              <boxGeometry args={[0.018, 0.2, 0.5]} />
              <meshStandardMaterial {...MAT.carbonBody} />
            </mesh>
          ))}
        </group>
      )}

      {/* Arka Kanat */}
      {renderGroup(
        "rear_wing",
        <group>
          {/* Swan-neck ana taşıyıcı dikmeler */}
          {([-0.14, 0.14] as const).map((x) => (
            <group key={x}>
              <mesh position={[x, 0.64, -1.04]} rotation={[-0.18, 0, 0]} castShadow>
                <boxGeometry args={[0.022, 0.64, 0.09]} />
                <meshStandardMaterial {...MAT.carbonDark} />
              </mesh>
              <mesh position={[x, 0.96, -1.1]} rotation={[0.45, 0, 0]} castShadow>
                <boxGeometry args={[0.022, 0.18, 0.08]} />
                <meshStandardMaterial {...MAT.alu} />
              </mesh>
            </group>
          ))}
          {/* Alt ana profil */}
          <mesh
            position={[0, 0.72, -1.12]}
            rotation={[0.14, 0, 0]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.98, 0.024, 0.28]} />
            <meshStandardMaterial {...MAT.carbonBody} />
          </mesh>
          {/* Orta flap */}
          <mesh position={[0, 0.84, -1.2]} rotation={[0.38, 0, 0]} castShadow>
            <boxGeometry args={[0.98, 0.02, 0.18]} />
            <meshStandardMaterial {...MAT.carbonClay} />
          </mesh>
          {/* Üst yüksek downforce flap */}
          <mesh position={[0, 0.95, -1.27]} rotation={[0.58, 0, 0]} castShadow>
            <boxGeometry args={[0.98, 0.018, 0.13]} />
            <meshStandardMaterial {...MAT.carbonDark} />
          </mesh>
          {/* Büyük slotlu arka endplate'ler */}
          {([-1, 1] as const).map((s) => (
            <group key={s} position={[s * 0.495, 0.8, -1.17]}>
              <mesh castShadow>
                <boxGeometry args={[0.018, 0.46, 0.42]} />
                <meshStandardMaterial {...MAT.carbonDark} />
              </mesh>
              <mesh position={[s * 0.01, 0.17, 0]}>
                <boxGeometry args={[0.005, 0.028, 0.36]} />
                <meshStandardMaterial {...MAT.accentOrange} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* ===================== 2. ŞASİ & KOKPİT ===================== */}

      {/* Şasi / Monokok */}
      {renderGroup(
        "monocoque",
        <group>
          {/* Alt taban plank */}
          <mesh position={[0, 0.11, 0.2]} castShadow receiveShadow>
            <boxGeometry args={[0.54, 0.04, 1.38]} />
            <meshStandardMaterial {...MAT.carbonDark} />
          </mesh>
          {/* Sol ve sağ kokpit duvarları */}
          {([-1, 1] as const).map((s) => (
            <mesh
              key={s}
              position={[s * 0.255, 0.31, 0.2]}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[0.055, 0.38, 1.36]} />
              <meshStandardMaterial {...MAT.carbonBody} />
            </mesh>
          ))}
          {/* Ön kokpit kapağı / bulkhead */}
          <mesh position={[0, 0.48, 0.72]} rotation={[0.16, 0, 0]} castShadow>
            <boxGeometry args={[0.54, 0.06, 0.42]} />
            <meshStandardMaterial {...MAT.carbonClay} />
          </mesh>
          {/* Arka güvenlik duvarı (Firewall) */}
          <mesh position={[0, 0.36, -0.17]} castShadow>
            <boxGeometry args={[0.52, 0.48, 0.045]} />
            <meshStandardMaterial {...MAT.carbonDark} />
          </mesh>
          {/* Arka çelik kafes alt şasi */}
          {([-1, 1] as const).map((s) => (
            <group key={s}>
              <TubeSegment
                start={[s * 0.24, 0.48, -0.18]}
                end={[s * 0.2, 0.36, -0.82]}
                radius={0.015}
                color="#475569"
              />
              <TubeSegment
                start={[s * 0.24, 0.14, -0.18]}
                end={[s * 0.2, 0.16, -0.82]}
                radius={0.015}
                color="#475569"
              />
              <TubeSegment
                start={[s * 0.2, 0.36, -0.82]}
                end={[s * 0.2, 0.16, -0.82]}
                radius={0.014}
                color="#475569"
              />
            </group>
          ))}
          {/* Kokpit üst kenar karbon şeridi */}
          {([-1, 1] as const).map((s) => (
            <mesh key={s} position={[s * 0.265, 0.51, 0.22]}>
              <boxGeometry args={[0.04, 0.025, 0.78]} />
              <meshStandardMaterial {...MAT.accentOrange} />
            </mesh>
          ))}
        </group>
      )}

      {/* Rollbar / Main Hoop */}
      {renderGroup(
        "rollbar",
        <group>
          {/* Main Hoop (Ana takla barı) */}
          <TubeSegment
            start={[-0.24, 0.48, -0.17]}
            end={[-0.17, 1.0, -0.17]}
            radius={0.018}
            color="#94a3b8"
          />
          <TubeSegment
            start={[0.24, 0.48, -0.17]}
            end={[0.17, 1.0, -0.17]}
            radius={0.018}
            color="#94a3b8"
          />
          <TubeSegment
            start={[-0.17, 1.0, -0.17]}
            end={[0.17, 1.0, -0.17]}
            radius={0.018}
            color="#94a3b8"
          />
          {/* Çapraz orta destek */}
          <TubeSegment
            start={[-0.22, 0.6, -0.17]}
            end={[0.17, 0.96, -0.17]}
            radius={0.013}
            color="#64748b"
          />
          {/* Main Hoop arka destek boruları */}
          <TubeSegment
            start={[-0.16, 0.96, -0.17]}
            end={[-0.2, 0.36, -0.78]}
            radius={0.014}
            color="#94a3b8"
          />
          <TubeSegment
            start={[0.16, 0.96, -0.17]}
            end={[0.2, 0.36, -0.78]}
            radius={0.014}
            color="#94a3b8"
          />
          {/* Front Hoop */}
          <TubeSegment
            start={[-0.24, 0.46, 0.52]}
            end={[-0.2, 0.66, 0.52]}
            radius={0.016}
            color="#94a3b8"
          />
          <TubeSegment
            start={[0.24, 0.46, 0.52]}
            end={[0.2, 0.66, 0.52]}
            radius={0.016}
            color="#94a3b8"
          />
          <TubeSegment
            start={[-0.2, 0.66, 0.52]}
            end={[0.2, 0.66, 0.52]}
            radius={0.016}
            color="#94a3b8"
          />
          {/* Headrest pedi */}
          <mesh position={[0, 0.78, -0.145]} castShadow>
            <boxGeometry args={[0.18, 0.16, 0.05]} />
            <meshStandardMaterial color="#1e2430" roughness={0.85} metalness={0.05} />
          </mesh>
        </group>
      )}

      {/* Koltuk */}
      {renderGroup(
        "seat",
        <group>
          {/* Oturma minderi */}
          <mesh position={[0, 0.17, 0.15]} rotation={[-0.12, 0, 0]} castShadow>
            <boxGeometry args={[0.36, 0.06, 0.38]} />
            <meshStandardMaterial color="#1a1f28" roughness={0.88} metalness={0.08} />
          </mesh>
          {/* Sırtlık */}
          <mesh position={[0, 0.36, -0.05]} rotation={[-0.36, 0, 0]} castShadow>
            <boxGeometry args={[0.36, 0.42, 0.06]} />
            <meshStandardMaterial color="#1a1f28" roughness={0.88} metalness={0.08} />
          </mesh>
          {/* Yan destekler */}
          {([-1, 1] as const).map((s) => (
            <mesh
              key={s}
              position={[s * 0.175, 0.3, 0.06]}
              rotation={[-0.18, 0, 0]}
              castShadow
            >
              <boxGeometry args={[0.04, 0.24, 0.3]} />
              <meshStandardMaterial {...MAT.carbonDark} />
            </mesh>
          ))}
          {/* 6 nokta emniyet kemeri şeritleri */}
          {([-0.08, 0.08] as const).map((x) => (
            <mesh key={x} position={[x, 0.38, -0.015]} rotation={[-0.36, 0, 0]}>
              <boxGeometry args={[0.042, 0.34, 0.014]} />
              <meshStandardMaterial {...MAT.accentOrange} />
            </mesh>
          ))}
        </group>
      )}

      {/* Direksiyon */}
      {renderGroup(
        "steering_wheel",
        <group>
          {/* Direksiyon mili */}
          <TubeSegment
            start={[0, 0.49, 0.47]}
            end={[0, 0.43, 0.72]}
            radius={0.012}
            color="#94a3b8"
          />
          {/* Butterfly gövde */}
          <group position={[0, 0.495, 0.45]} rotation={[0.25, 0, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.24, 0.13, 0.022]} />
              <meshStandardMaterial {...MAT.carbonDark} />
            </mesh>
            {/* Telemetri ekranı */}
            <mesh position={[0, 0.015, -0.013]}>
              <boxGeometry args={[0.095, 0.055, 0.004]} />
              <meshStandardMaterial
                color="#0ea5e9"
                emissive="#0284c7"
                emissiveIntensity={0.75}
                roughness={0.2}
                metalness={0.1}
              />
            </mesh>
            {/* Elcik uçları */}
            {([-0.115, 0.115] as const).map((x) => (
              <mesh key={x} position={[x, 0, -0.005]} castShadow>
                <boxGeometry args={[0.028, 0.125, 0.03]} />
                <meshStandardMaterial color="#334155" roughness={0.9} metalness={0.05} />
              </mesh>
            ))}
            {/* Döner tork/rejen butonları */}
            {([-0.068, 0.068] as const).map((x) => (
              <mesh
                key={x}
                position={[x, -0.028, -0.014]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <cylinderGeometry args={[0.012, 0.012, 0.012, 12]} />
                <meshStandardMaterial {...MAT.accentOrange} />
              </mesh>
            ))}
          </group>
        </group>
      )}

      {/* Pedal Seti (Sadece Gaz + Fren — Saf EV) */}
      {renderGroup(
        "pedal_box",
        <group position={[0, 0.18, 0.78]}>
          {/* Alüminyum taban plakası */}
          <mesh castShadow>
            <boxGeometry args={[0.3, 0.02, 0.16]} />
            <meshStandardMaterial {...MAT.alu} />
          </mesh>
          {/* Fren pedalı (sol) */}
          <mesh position={[-0.07, 0.09, 0.03]} rotation={[0.18, 0, 0]} castShadow>
            <boxGeometry args={[0.055, 0.16, 0.014]} />
            <meshStandardMaterial {...MAT.alu} />
          </mesh>
          {/* Gaz pedalı (sağ, APPS sensörlü) */}
          <mesh position={[0.07, 0.095, 0.03]} rotation={[0.14, 0, 0]} castShadow>
            <boxGeometry args={[0.048, 0.17, 0.014]} />
            <meshStandardMaterial {...MAT.accentOrange} />
          </mesh>
          {/* Çift master silindir (fren balans) */}
          {([-0.095, -0.045] as const).map((x) => (
            <mesh key={x} position={[x, 0.055, 0.1]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.016, 0.016, 0.1, 12]} />
              <meshStandardMaterial color="#475569" roughness={0.3} metalness={0.8} />
            </mesh>
          ))}
        </group>
      )}

      {/* ===================== 3. GÜÇ AKTARMA & HV/LV ===================== */}

      {/* Akümülatör / Hücre Modülü (TSAC) */}
      {renderGroup(
        "accumulator",
        <group position={[0, 0.31, -0.37]}>
          {/* Ana TSAC muhafazası */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.42, 0.36, 0.36]} />
            <meshStandardMaterial color="#1f2733" roughness={0.48} metalness={0.62} />
          </mesh>
          {/* Üst hücre segment blokları */}
          {([-0.12, 0, 0.12] as const).map((x) => (
            <mesh key={x} position={[x, 0.19, 0]} castShadow>
              <boxGeometry args={[0.1, 0.032, 0.3]} />
              <meshStandardMaterial {...MAT.hvCable} />
            </mesh>
          ))}
          {/* HV uyarı etiketi şeridi */}
          <mesh position={[0, 0.09, -0.182]}>
            <boxGeometry args={[0.26, 0.055, 0.008]} />
            <meshStandardMaterial color="#facc15" roughness={0.45} metalness={0.1} />
          </mesh>
          {/* HV çıkış kabloları */}
          <TubeSegment
            start={[-0.08, 0.18, -0.16]}
            end={[-0.08, 0.16, -0.26]}
            radius={0.013}
            color="#ff5500"
            roughness={0.4}
            metalness={0.1}
          />
          <TubeSegment
            start={[0.08, 0.18, -0.16]}
            end={[0.08, 0.16, -0.26]}
            radius={0.013}
            color="#ff5500"
            roughness={0.4}
            metalness={0.1}
          />
        </group>
      )}

      {/* İnverter (Bamocar D3 tarzı) */}
      {renderGroup(
        "inverter",
        <group position={[0, 0.45, -0.68]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.28, 0.14, 0.2]} />
            <meshStandardMaterial {...MAT.alu} />
          </mesh>
          {/* Soğutma kanatçıkları */}
          {([-0.1, -0.05, 0, 0.05, 0.1] as const).map((x) => (
            <mesh key={x} position={[x, 0.08, 0]}>
              <boxGeometry args={[0.014, 0.025, 0.18]} />
              <meshStandardMaterial color="#334155" roughness={0.35} metalness={0.8} />
            </mesh>
          ))}
          {/* 3 fazlı HV motor kabloları */}
          {([-0.06, 0, 0.06] as const).map((x) => (
            <TubeSegment
              key={x}
              start={[x, -0.06, -0.04]}
              end={[x, -0.18, -0.1]}
              radius={0.011}
              color="#ff5500"
              roughness={0.4}
              metalness={0.1}
            />
          ))}
        </group>
      )}

      {/* Elektrik Motoru (Emrax 228 aksiyel akılı pancake) */}
      {renderGroup(
        "electric_motor",
        <group position={[0, 0.24, -0.78]}>
          {/* Ana motor gövdesi */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.135, 0.135, 0.12, 28]} />
            <meshStandardMaterial color="#2c3440" roughness={0.3} metalness={0.86} />
          </mesh>
          {/* Bakır stator halkası */}
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.128, 0.128, 0.05, 28]} />
            <meshStandardMaterial {...MAT.copper} />
          </mesh>
          {/* Diferansiyel & aks milleri */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.022, 0.022, 1.06, 16]} />
            <meshStandardMaterial {...MAT.steel} />
          </mesh>
          {/* Soğutma flanşı vurgusu */}
          <mesh position={[0.062, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.11, 0.012, 10, 24]} />
            <meshStandardMaterial {...MAT.accentOrange} />
          </mesh>
        </group>
      )}

      {/* BMS & IMD (Sağ HV kutusu) */}
      {renderGroup(
        "bms_imd",
        <group position={[0.255, 0.31, -0.37]}>
          <mesh castShadow>
            <boxGeometry args={[0.08, 0.18, 0.24]} />
            <meshStandardMaterial {...MAT.pcbGreen} />
          </mesh>
          {/* IMD alüminyum blok */}
          <mesh position={[0.015, 0.04, 0.05]} castShadow>
            <boxGeometry args={[0.065, 0.075, 0.09]} />
            <meshStandardMaterial {...MAT.alu} />
          </mesh>
          {/* Durum LED'i */}
          <mesh position={[0.045, -0.04, -0.05]}>
            <sphereGeometry args={[0.014, 10, 10]} />
            <meshStandardMaterial
              color="#22c55e"
              emissive="#22c55e"
              emissiveIntensity={0.9}
              roughness={0.2}
            />
          </mesh>
        </group>
      )}

      {/* TSAL & Güvenlik Röleleri */}
      {renderGroup(
        "tsal_safety",
        <group>
          {/* Sol AIR kontaktör kutusu */}
          <mesh position={[-0.255, 0.31, -0.37]} castShadow>
            <boxGeometry args={[0.085, 0.18, 0.24]} />
            <meshStandardMaterial color="#1f2937" roughness={0.45} metalness={0.6} />
          </mesh>
          <mesh position={[-0.298, 0.31, -0.37]}>
            <boxGeometry args={[0.01, 0.09, 0.16]} />
            <meshStandardMaterial {...MAT.hvCable} />
          </mesh>
          {/* Main Hoop üstü TSAL ikaz lambası */}
          <group position={[0, 1.07, -0.17]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.028, 0.032, 0.07, 16]} />
              <meshStandardMaterial {...MAT.tsalGreen} />
            </mesh>
            <mesh position={[0, -0.05, 0]}>
              <boxGeometry args={[0.05, 0.04, 0.05]} />
              <meshStandardMaterial {...MAT.carbonDark} />
            </mesh>
          </group>
          {/* Sol/Sağ acil durdurma (E-Stop) mantar butonları */}
          {([-0.28, 0.28] as const).map((x) => (
            <mesh key={x} position={[x, 0.52, -0.05]}>
              <cylinderGeometry args={[0.022, 0.022, 0.022, 16]} />
              <meshStandardMaterial {...MAT.estopRed} />
            </mesh>
          ))}
        </group>
      )}

      {/* ===================== 4. SÜSPANSİYON & YÜRÜYEN ===================== */}

      {/* Salıncaklar */}
      {renderGroup(
        "wishbones",
        <group>
          <group userData={{ symSide: -1 }}>
            <WishboneCorner side={-1} zPos={0.78} />
            <WishboneCorner side={-1} zPos={-0.78} />
          </group>
          <group userData={{ symSide: 1 }}>
            <WishboneCorner side={1} zPos={0.78} />
            <WishboneCorner side={1} zPos={-0.78} />
          </group>
        </group>
      )}

      {/* Amortisör / Coilover (Öhlins altın eloksal) */}
      {renderGroup(
        "coilovers",
        <group>
          {/* Ön sol/sağ inboard coilover */}
          {([-1, 1] as const).map((s) => (
            <group
              key={`f-${s}`}
              position={[s * 0.17, 0.45, 0.72]}
              rotation={[0.45, 0, s * -0.45]}
            >
              <mesh castShadow>
                <cylinderGeometry args={[0.024, 0.024, 0.22, 14]} />
                <meshStandardMaterial {...MAT.goldOhlins} />
              </mesh>
              <mesh position={[0, -0.02, 0]}>
                <cylinderGeometry args={[0.031, 0.031, 0.11, 14]} />
                <meshStandardMaterial color="#facc15" roughness={0.35} metalness={0.55} />
              </mesh>
            </group>
          ))}
          {/* Arka sol/sağ coilover */}
          {([-1, 1] as const).map((s) => (
            <group
              key={`r-${s}`}
              position={[s * 0.19, 0.43, -0.74]}
              rotation={[-0.35, 0, s * -0.42]}
            >
              <mesh castShadow>
                <cylinderGeometry args={[0.024, 0.024, 0.22, 14]} />
                <meshStandardMaterial {...MAT.goldOhlins} />
              </mesh>
              <mesh position={[0, -0.02, 0]}>
                <cylinderGeometry args={[0.031, 0.031, 0.11, 14]} />
                <meshStandardMaterial color="#facc15" roughness={0.35} metalness={0.55} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* Porya & Dikme */}
      {renderGroup(
        "hub_upright",
        <group>
          {([-1, 1] as const).map((s) => (
            <group key={s} userData={{ symSide: s }}>
              <mesh position={[s * 0.56, 0.23, 0.78]} castShadow>
                <boxGeometry args={[0.06, 0.18, 0.11]} />
                <meshStandardMaterial {...MAT.alu} />
              </mesh>
              <mesh position={[s * 0.56, 0.23, -0.78]} castShadow>
                <boxGeometry args={[0.06, 0.18, 0.11]} />
                <meshStandardMaterial {...MAT.alu} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* Fren Kaliperleri & Diskler */}
      {renderGroup(
        "brake_calipers",
        <group>
          {([-1, 1] as const).map((s) => (
            <group key={s} userData={{ symSide: s }}>
              {/* Ön fren */}
              <group position={[s * 0.57, 0.23, 0.78]}>
                <mesh rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.115, 0.115, 0.014, 24]} />
                  <meshStandardMaterial color="#94a3b8" roughness={0.35} metalness={0.88} />
                </mesh>
                <mesh position={[0, 0.03, -0.095]} castShadow>
                  <boxGeometry args={[0.055, 0.095, 0.065]} />
                  <meshStandardMaterial {...MAT.accentOrange} />
                </mesh>
              </group>
              {/* Arka fren */}
              <group position={[s * 0.57, 0.23, -0.78]}>
                <mesh rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.105, 0.105, 0.014, 24]} />
                  <meshStandardMaterial color="#94a3b8" roughness={0.35} metalness={0.88} />
                </mesh>
                <mesh position={[0, 0.025, 0.088]} castShadow>
                  <boxGeometry args={[0.05, 0.085, 0.06]} />
                  <meshStandardMaterial {...MAT.accentOrange} />
                </mesh>
              </group>
            </group>
          ))}
        </group>
      )}

      {/* Lastik & Jant */}
      {renderGroup(
        "wheels_tires",
        <group>
          <group userData={{ symSide: -1 }}>
            <WheelUnit position={[-0.62, 0.23, 0.78]} width={0.21} isRight={false} />
            <WheelUnit position={[-0.63, 0.23, -0.78]} width={0.23} isRight={false} />
          </group>
          <group userData={{ symSide: 1 }}>
            <WheelUnit position={[0.62, 0.23, 0.78]} width={0.21} isRight={true} />
            <WheelUnit position={[0.63, 0.23, -0.78]} width={0.23} isRight={true} />
          </group>
        </group>
      )}

      {/* ===================== 5. OTONOM (DV) DONANIMI ===================== */}
      {dvEnabled && (
        <group name="FS_DV_Layer">
          {/* LiDAR */}
          {renderGroup(
            "dv_lidar",
            <group position={[0, 0.45, 1.07]}>
              {/* Montaj ayağı */}
              <mesh position={[0, -0.04, 0]} castShadow>
                <boxGeometry args={[0.12, 0.04, 0.12]} />
                <meshStandardMaterial {...MAT.dvBody} />
              </mesh>
              {/* Silindirik LiDAR kafası */}
              <mesh position={[0, 0.025, 0]} castShadow>
                <cylinderGeometry args={[0.055, 0.055, 0.08, 24]} />
                <meshStandardMaterial {...MAT.dvBody} />
              </mesh>
              {/* Cyan lazer penceresi */}
              <mesh position={[0, 0.025, 0]}>
                <cylinderGeometry args={[0.0565, 0.0565, 0.032, 24]} />
                <meshStandardMaterial {...MAT.dvAccent} />
              </mesh>
            </group>
          )}

          {/* Stereo Kamera */}
          {renderGroup(
            "dv_stereo_camera",
            <group position={[0, 1.045, -0.075]}>
              <mesh castShadow>
                <boxGeometry args={[0.24, 0.048, 0.055]} />
                <meshStandardMaterial {...MAT.dvBody} />
              </mesh>
              {([-0.075, 0.075] as const).map((x) => (
                <mesh
                  key={x}
                  position={[x, 0, 0.028]}
                  rotation={[Math.PI / 2, 0, 0]}
                >
                  <cylinderGeometry args={[0.017, 0.017, 0.012, 16]} />
                  <meshStandardMaterial {...MAT.dvAccent} />
                </mesh>
              ))}
            </group>
          )}

          {/* ASSI Işıkları */}
          {renderGroup(
            "dv_assi",
            <group>
              {/* Sol ve sağ rollbar üst yan ışıkları */}
              {([-1, 1] as const).map((s) => (
                <group
                  key={s}
                  userData={{ symSide: s }}
                  position={[s * 0.25, 0.85, -0.17]}
                >
                  <mesh castShadow>
                    <boxGeometry args={[0.045, 0.045, 0.06]} />
                    <meshStandardMaterial {...MAT.dvBody} />
                  </mesh>
                  <mesh position={[s * 0.02, 0, 0]}>
                    <sphereGeometry args={[0.02, 12, 12]} />
                    <meshStandardMaterial {...MAT.dvAccent} />
                  </mesh>
                </group>
              ))}
              {/* Ön görüş ışığı */}
              <group position={[0, 0.54, 0.6]}>
                <mesh>
                  <boxGeometry args={[0.14, 0.032, 0.04]} />
                  <meshStandardMaterial {...MAT.dvBody} />
                </mesh>
                <mesh position={[0, 0, 0.022]}>
                  <boxGeometry args={[0.11, 0.016, 0.008]} />
                  <meshStandardMaterial {...MAT.dvAccent} />
                </mesh>
              </group>
            </group>
          )}

          {/* EBS (Pnömatik Acil Frenleme) */}
          {renderGroup(
            "dv_ebs",
            <group position={[-0.295, 0.43, 0.16]}>
              {/* Valf bloğu */}
              <mesh castShadow>
                <boxGeometry args={[0.075, 0.11, 0.18]} />
                <meshStandardMaterial {...MAT.alu} />
              </mesh>
              {/* Çift pnömatik basınç tüpü */}
              {([-0.045, 0.045] as const).map((z) => (
                <mesh
                  key={z}
                  position={[-0.028, 0.02, z]}
                  rotation={[Math.PI / 2, 0, 0]}
                  castShadow
                >
                  <cylinderGeometry args={[0.022, 0.022, 0.15, 16]} />
                  <meshStandardMaterial color="#0284c7" roughness={0.3} metalness={0.65} />
                </mesh>
              ))}
              {/* EBS durum ışığı */}
              <mesh position={[-0.042, 0.06, 0]}>
                <sphereGeometry args={[0.012, 10, 10]} />
                <meshStandardMaterial {...MAT.dvAccent} />
              </mesh>
            </group>
          )}
        </group>
      )}
    </group>
  );
}
