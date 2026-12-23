"use client";

import {
  Box,
  Cpu,
  Gauge,
  Layers,
  Shield,
  SlidersHorizontal,
  Wind,
  X,
  Zap,
} from "lucide-react";
import {
  CAR_PARTS,
  ZONES,
  type PartId,
  type ZoneId,
} from "@/data/carParts";

interface ZoneControlPanelProps {
  activeZone: ZoneId;
  dvEnabled: boolean;
  hoveredPartId: PartId | null;
  selectedPartId: PartId | null;
  listingCounts: Partial<Record<PartId, number>>;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onToggleMobile: () => void;
  onSelectZone: (zoneId: ZoneId) => void;
  onHoverPart: (partId: PartId | null) => void;
  onClickPart: (partId: PartId) => void;
}

const ZONE_ICONS: Record<ZoneId, React.ReactNode> = {
  overview: <Layers className="h-4 w-4" />,
  aero: <Wind className="h-4 w-4" />,
  powertrain: <Zap className="h-4 w-4" />,
  suspension: <Gauge className="h-4 w-4" />,
  chassis: <Shield className="h-4 w-4" />,
};

export function ZoneControlPanel({
  activeZone,
  dvEnabled,
  hoveredPartId,
  selectedPartId,
  listingCounts,
  mobileOpen,
  onCloseMobile,
  onToggleMobile,
  onSelectZone,
  onHoverPart,
  onClickPart,
}: ZoneControlPanelProps) {
  const visibleCoreParts =
    activeZone === "overview"
      ? CAR_PARTS.filter((p) => !p.isDV)
      : CAR_PARTS.filter((p) => p.zone === activeZone && !p.isDV);

  const dvParts = dvEnabled ? CAR_PARTS.filter((p) => p.isDV) : [];

  const panelContent = (
    <div className="flex h-full flex-col bg-[#0f131b]/95 backdrop-blur-md">
      {/* Üst Başlık */}
      <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
        <div>
          <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-widest text-[#ff7a33]">
            3D Bölge Kontrolü
          </p>
          <h2 className="font-display text-sm font-semibold text-white">
            EV Alt Sistemleri
          </h2>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Paneli kapat"
          className="rounded-md p-1.5 text-slate-400 hover:bg-white/[0.08] hover:text-white md:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Bölge Seçim Listesi */}
      <div className="border-b border-white/[0.08] p-2.5">
        <div className="space-y-1">
          {ZONES.map((zone) => {
            const active = activeZone === zone.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => {
                  onSelectZone(zone.id);
                }}
                className={`group relative flex w-full items-start gap-2.5 rounded-lg border px-3 py-2 text-left transition ${
                  active
                    ? "border-[#ff5500]/50 bg-[#ff5500]/12 text-white"
                    : "border-transparent bg-transparent text-slate-300 hover:border-white/[0.07] hover:bg-white/[0.04]"
                }`}
              >
                {active && (
                  <span className="absolute bottom-2 left-0 top-2 w-0.5 rounded-r bg-[#ff5500]" />
                )}
                <span
                  className={`mt-0.5 shrink-0 ${
                    active ? "text-[#ff6a1a]" : "text-slate-400 group-hover:text-slate-200"
                  }`}
                >
                  {ZONE_ICONS[zone.id]}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="truncate text-xs font-semibold">
                      {zone.label}
                    </span>
                    {zone.autoXRay && (
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.5 font-mono-tech text-[9px] font-semibold uppercase tracking-wide ${
                          active
                            ? "bg-[#ff5500]/25 text-[#ffb088]"
                            : "bg-white/[0.06] text-slate-400"
                        }`}
                      >
                        X-Ray
                      </span>
                    )}
                  </div>
                  <p className="truncate text-[10px] text-slate-400">
                    {zone.shortDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Parça Listesi (Hover = 3D Patlat) */}
      <div className="studio-scroll flex-1 overflow-y-auto p-2.5">
        <div className="mb-1.5 flex items-center justify-between px-1.5">
          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Parçalar ({visibleCoreParts.length + dvParts.length})
          </span>
          <span className="text-[10px] text-slate-500">Üzerine gel: patlat</span>
        </div>

        <div className="space-y-1">
          {visibleCoreParts.map((part) => {
            const count = listingCounts[part.id] ?? 0;
            const isActive =
              hoveredPartId === part.id || selectedPartId === part.id;
            return (
              <button
                key={part.id}
                type="button"
                onMouseEnter={() => onHoverPart(part.id)}
                onMouseLeave={() => onHoverPart(null)}
                onClick={() => {
                  onClickPart(part.id);
                  onCloseMobile();
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition ${
                  isActive
                    ? "border-[#ff5500]/45 bg-[#ff5500]/10 text-white"
                    : "border-transparent bg-white/[0.02] text-slate-300 hover:border-white/[0.08] hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <Box
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isActive ? "text-[#ff6a1a]" : "text-slate-500"
                    }`}
                  />
                  <span className="truncate text-xs font-medium">{part.name}</span>
                </div>
                <span
                  className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold ${
                    isActive
                      ? "bg-[#ff5500]/25 text-[#ffb088]"
                      : "bg-white/[0.06] text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Opsiyonel Otonom (DV) Bölümü */}
        {dvEnabled && dvParts.length > 0 && (
          <div className="mt-4">
            <div className="mb-1.5 flex items-center gap-1.5 px-1.5">
              <Cpu className="h-3.5 w-3.5 text-[#00d4ff]" />
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#38e1ff]">
                Otonom (DV) Donanımı
              </span>
            </div>
            <div className="space-y-1">
              {dvParts.map((part) => {
                const count = listingCounts[part.id] ?? 0;
                const isActive =
                  hoveredPartId === part.id || selectedPartId === part.id;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onMouseEnter={() => onHoverPart(part.id)}
                    onMouseLeave={() => onHoverPart(null)}
                    onClick={() => {
                      onClickPart(part.id);
                      onCloseMobile();
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition ${
                      isActive
                        ? "border-[#00d4ff]/50 bg-[#00d4ff]/12 text-white"
                        : "border-[#00d4ff]/15 bg-[#00d4ff]/[0.04] text-slate-200 hover:border-[#00d4ff]/40 hover:bg-[#00d4ff]/10"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00d4ff] shadow-[0_0_6px_#00d4ff]" />
                      <span className="truncate text-xs font-medium">
                        {part.name}
                      </span>
                    </div>
                    <span className="shrink-0 rounded-md bg-[#00d4ff]/15 px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#5ce8ff]">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Alt Bilgi */}
      <div className="border-t border-white/[0.08] px-4 py-2.5 text-[10px] text-slate-500">
        <span className="font-mono-tech text-slate-400">GLB Hazır:</span> Tüm
        parçalar <code className="text-slate-300">carParts.ts</code> mesh
        isimleriyle eşleşir.
      </div>
    </div>
  );

  return (
    <>
      {/* Masaüstü Sabit Sol Panel */}
      <aside className="hidden w-72 shrink-0 border-r border-white/[0.08] md:block lg:w-80">
        {panelContent}
      </aside>

      {/* Mobil Açma Butonu */}
      {!mobileOpen && (
        <button
          type="button"
          onClick={onToggleMobile}
          className="fixed bottom-4 left-4 z-30 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#10151f]/92 px-3.5 py-2 text-xs font-semibold text-slate-100 shadow-[0_8px_28px_rgba(0,0,0,0.6)] backdrop-blur-md md:hidden"
        >
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#ff5500]" />
          Bölgeler & Parçalar
        </button>
      )}

      {/* Mobil Çekmece */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-[82vw] max-w-xs border-r border-white/10 shadow-2xl">
            {panelContent}
          </aside>
        </div>
      )}
    </>
  );
}
