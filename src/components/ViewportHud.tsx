"use client";

import {
  Cpu,
  Eye,
  List,
  RotateCcw,
  X,
  ArrowUpRight,
} from "lucide-react";
import {
  PARTS_BY_ID,
  ZONES,
  type PartId,
  type ZoneId,
} from "@/data/carParts";

interface ViewportHudProps {
  activeZone: ZoneId;
  dvEnabled: boolean;
  manualXRay: boolean;
  autoXRayActive: boolean;
  totalListingsCount: number;
  mobileSelectedPartId: PartId | null;
  mobileSelectedCount: number;
  onToggleDV: () => void;
  onToggleXRay: () => void;
  onResetView: () => void;
  onOpenAllListings: () => void;
  onOpenMobileSelectedPart: () => void;
  onDismissMobileSelected: () => void;
}

export function ViewportHud({
  activeZone,
  dvEnabled,
  manualXRay,
  autoXRayActive,
  totalListingsCount,
  mobileSelectedPartId,
  mobileSelectedCount,
  onToggleDV,
  onToggleXRay,
  onResetView,
  onOpenAllListings,
  onOpenMobileSelectedPart,
  onDismissMobileSelected,
}: ViewportHudProps) {
  const zoneMeta = ZONES.find((z) => z.id === activeZone);
  const mobilePart = mobileSelectedPartId
    ? PARTS_BY_ID[mobileSelectedPartId]
    : null;
  const xRayOn = manualXRay || autoXRayActive;

  return (
    <>
      {/* Üst HUD Satırı (Dar ekranlarda üst üste binmez) */}
      <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex flex-wrap items-start justify-between gap-2 sm:inset-x-4 sm:top-4">
        {/* Sol Üst Aktif Bölge Durum Etiketi */}
        <div className="inline-flex flex-col gap-0.5 rounded-xl border border-white/10 bg-[#0d121a]/82 px-3 py-2 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#ff5500] shadow-[0_0_8px_#ff5500]" />
            <span className="font-display text-xs font-semibold text-white sm:text-sm">
              {zoneMeta?.label}
            </span>
          </div>
          <p className="hidden text-[11px] text-slate-400 lg:block">
            {zoneMeta?.shortDesc}
          </p>
        </div>

        {/* Sağ Üst Kontroller (DV, X-Ray, Sıfırla, Tüm İlanlar) */}
        <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2">
        {/* Otonom (DV) Donanımı Anahtarı */}
        <button
          type="button"
          role="switch"
          aria-checked={dvEnabled}
          onClick={onToggleDV}
          className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold backdrop-blur-md transition ${
            dvEnabled
              ? "border-[#00d4ff]/60 bg-[#00d4ff]/15 text-[#7aeaff] shadow-[0_0_20px_rgba(0,212,255,0.2)]"
              : "border-white/10 bg-[#0d121a]/82 text-slate-300 hover:border-white/20 hover:text-white"
          }`}
        >
          <Cpu className={`h-3.5 w-3.5 ${dvEnabled ? "text-[#00d4ff]" : "text-slate-400"}`} />
          <span className="hidden sm:inline">Otonom (DV) Donanımı</span>
          <span className="sm:hidden">DV</span>
          <span
            className={`relative ml-0.5 inline-flex h-4 w-7 items-center rounded-full transition ${
              dvEnabled ? "bg-[#00d4ff]" : "bg-slate-700"
            }`}
          >
            <span
              className={`h-3 w-3 rounded-full bg-white shadow transition-transform ${
                dvEnabled ? "translate-x-3.5" : "translate-x-0.5"
              }`}
            />
          </span>
        </button>

        {/* X-Ray Modu Butonu */}
        <button
          type="button"
          onClick={onToggleXRay}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold backdrop-blur-md transition ${
            xRayOn
              ? "border-[#ff5500]/55 bg-[#ff5500]/16 text-[#ffad85]"
              : "border-white/10 bg-[#0d121a]/82 text-slate-300 hover:border-white/20 hover:text-white"
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          <span>X-Ray</span>
          {autoXRayActive && !manualXRay && (
            <span className="rounded bg-[#ff5500]/25 px-1 py-0.5 font-mono-tech text-[9px] uppercase text-[#ffc3a3]">
              Oto
            </span>
          )}
        </button>

        {/* Kamera Sıfırla */}
        <button
          type="button"
          onClick={onResetView}
          title="Görünümü sıfırla"
          aria-label="Görünümü sıfırla"
          className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-[#0d121a]/82 text-slate-300 backdrop-blur-md transition hover:border-white/20 hover:text-white sm:h-[34px] sm:w-[34px]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>

        {/* Tüm İlanlar */}
        <button
          type="button"
          onClick={onOpenAllListings}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0d121a]/82 px-3 py-2 text-xs font-semibold text-slate-200 backdrop-blur-md transition hover:border-white/25 hover:text-white"
        >
          <List className="h-3.5 w-3.5 text-[#ff5500]" />
          <span className="hidden lg:inline">Tüm İlanlar</span>
          <span className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono-tech text-[10px] text-slate-200">
            {totalListingsCount}
          </span>
        </button>
        </div>
      </div>

      {/* Masaüstü Alt Kontrol İpucu */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 hidden max-w-[calc(100%-2rem)] -translate-x-1/2 md:block">
        <div className="flex items-center gap-3 whitespace-nowrap rounded-full border border-white/[0.08] bg-[#0b0f17]/80 px-4 py-1.5 font-mono-tech text-[10px] tracking-wide text-slate-400 backdrop-blur-md">
          <span>Sol Tık: Döndür</span>
          <span className="text-slate-600">·</span>
          <span>Tekerlek: Yakınlaştır</span>
          <span className="text-slate-600">·</span>
          <span>Üzerine Gel: Patlat</span>
          <span className="text-slate-600">·</span>
          <span className="text-slate-200">Tıkla: İlanlar</span>
        </div>
      </div>

      {/* Mobil / Dokunmatik Alt Aksiyon Çubuğu */}
      {mobilePart && (
        <div className="animate-modal-in fixed bottom-16 left-3 right-3 z-30 md:bottom-4 md:left-auto md:right-4 md:w-80">
          <div className="rounded-2xl border border-white/15 bg-[#0f141e]/95 p-3.5 shadow-[0_14px_40px_rgba(0,0,0,0.75)] backdrop-blur-md">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      mobilePart.isDV ? "bg-[#00d4ff]" : "bg-[#ff5500]"
                    }`}
                  />
                  <h3 className="truncate font-display text-sm font-semibold text-white">
                    {mobilePart.name}
                  </h3>
                </div>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {mobilePart.specsHint}
                </p>
              </div>
              <button
                type="button"
                onClick={onDismissMobileSelected}
                aria-label="Seçimi kapat"
                className="rounded-lg p-1 text-slate-400 hover:bg-white/[0.08] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={onOpenMobileSelectedPart}
              className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition ${
                mobilePart.isDV
                  ? "bg-[#0284c7] hover:bg-[#0396de]"
                  : "bg-[#ff5500] hover:bg-[#ff661a]"
              }`}
            >
              <span>İlanları Gör ({mobileSelectedCount})</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
