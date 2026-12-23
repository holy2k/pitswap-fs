"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  GraduationCap,
  MapPin,
  MessageSquarePlus,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  PARTS_BY_ID,
  ZONE_LABEL_MAP,
  type PartId,
} from "@/data/carParts";
import {
  PART_CONDITIONS,
  type Listing,
  type ListingType,
  type PartCondition,
} from "@/data/mockListings";
import { FST26_TEAMS, FST26_TEAM_BY_NAME } from "@/data/fstTeams";

interface ListingsDrawerProps {
  open: boolean;
  selectedPartId: PartId | null;
  listings: Listing[];
  listingTypeFilter: "Tümü" | ListingType;
  searchQuery: string;
  offeredListingIds: Set<string>;
  onListingTypeFilterChange: (type: "Tümü" | ListingType) => void;
  onShowAllParts: () => void;
  onClose: () => void;
  onOpenOfferModal: (listing: Listing) => void;
  onOpenCreateForPart: (partId?: PartId) => void;
}

const TYPE_BADGE_STYLE: Record<ListingType, string> = {
  Takas: "border-amber-500/35 bg-amber-500/12 text-amber-300",
  Satılık: "border-emerald-500/35 bg-emerald-500/12 text-emerald-300",
  "Yarış Desteği / Ödünç":
    "border-sky-500/35 bg-sky-500/12 text-sky-300",
};

const CONDITION_BADGE_STYLE: Record<PartCondition, string> = {
  Sıfır: "border-white/12 bg-white/[0.06] text-slate-100",
  "Test Kullanımlı": "border-white/10 bg-white/[0.04] text-slate-300",
  Yedek: "border-purple-400/25 bg-purple-400/10 text-purple-200",
};

export function ListingsDrawer({
  open,
  selectedPartId,
  listings,
  listingTypeFilter,
  searchQuery,
  offeredListingIds,
  onListingTypeFilterChange,
  onShowAllParts,
  onClose,
  onOpenOfferModal,
  onOpenCreateForPart,
}: ListingsDrawerProps) {
  const [conditionFilter, setConditionFilter] = useState<"Tümü" | PartCondition>(
    "Tümü"
  );
  const [teamFilter, setTeamFilter] = useState<string>("Tümü");

  const selectedPart = selectedPartId ? PARTS_BY_ID[selectedPartId] : null;

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase("tr-TR");
    return listings.filter((item) => {
      if (selectedPartId && item.partId !== selectedPartId) return false;
      if (listingTypeFilter !== "Tümü" && item.type !== listingTypeFilter) {
        return false;
      }
      if (conditionFilter !== "Tümü" && item.condition !== conditionFilter) {
        return false;
      }
      if (teamFilter !== "Tümü" && item.teamName !== teamFilter) {
        return false;
      }
      if (!selectedPartId && q) {
        const part = PARTS_BY_ID[item.partId];
        const university = FST26_TEAM_BY_NAME[item.teamName]?.university ?? "";
        const hit =
          item.title.toLocaleLowerCase("tr-TR").includes(q) ||
          item.teamName.toLocaleLowerCase("tr-TR").includes(q) ||
          university.toLocaleLowerCase("tr-TR").includes(q) ||
          item.city.toLocaleLowerCase("tr-TR").includes(q) ||
          item.description.toLocaleLowerCase("tr-TR").includes(q) ||
          part.name.toLocaleLowerCase("tr-TR").includes(q) ||
          item.specs.some((s) => s.toLocaleLowerCase("tr-TR").includes(q));
        if (!hit) return false;
      }
      return true;
    });
  }, [
    listings,
    selectedPartId,
    listingTypeFilter,
    conditionFilter,
    teamFilter,
    searchQuery,
  ]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Yarı saydam arka plan (3D sahneyi tıklayarak kapatır) */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px] md:bg-black/25"
        onClick={onClose}
      />

      {/* Sağ Çekmece */}
      <aside className="animate-drawer-in relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/12 bg-[#0f131b]/98 shadow-[-20px_0_60px_rgba(0,0,0,0.7)]">
        {/* Başlık */}
        <div className="border-b border-white/[0.08] px-5 py-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              {selectedPart ? (
                <>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wide ${
                        selectedPart.isDV
                          ? "border-[#00d4ff]/35 bg-[#00d4ff]/12 text-[#5ce8ff]"
                          : "border-[#ff5500]/35 bg-[#ff5500]/12 text-[#ff9157]"
                      }`}
                    >
                      {ZONE_LABEL_MAP[selectedPart.zone]}
                    </span>
                    <button
                      type="button"
                      onClick={onShowAllParts}
                      className="text-[11px] font-medium text-slate-400 underline-offset-2 hover:text-white hover:underline"
                    >
                      Tüm İlanları Gör
                    </button>
                  </div>
                  <h2 className="mt-1.5 font-display text-lg font-bold text-white">
                    {selectedPart.name}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {selectedPart.specsHint}
                  </p>
                </>
              ) : (
                <>
                  <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#ff7a33]">
                    Pazar Yeri
                  </span>
                  <h2 className="mt-0.5 font-display text-lg font-bold text-white">
                    Tüm EV & DV İlanları
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {filteredListings.length} aktif takım ilanı listeleniyor
                  </p>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Çekmeceyi kapat"
              className="rounded-lg border border-white/[0.08] p-1.5 text-slate-400 transition hover:bg-white/[0.08] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* İlan Türü ve Durum Filtreleri */}
          <div className="mt-3 space-y-2">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  "Tümü",
                  "Takas",
                  "Satılık",
                  "Yarış Desteği / Ödünç",
                ] as const
              ).map((type) => {
                const active = listingTypeFilter === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => onListingTypeFilterChange(type)}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition ${
                      active
                        ? "border-[#ff5500]/60 bg-[#ff5500] text-white"
                        : "border-white/[0.08] bg-white/[0.03] text-slate-400 hover:text-white"
                    }`}
                  >
                    {type === "Yarış Desteği / Ödünç" ? "Yarış Desteği" : type}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] text-slate-500">Durum:</span>
              {(["Tümü", ...PART_CONDITIONS] as const).map((cond) => {
                const active = conditionFilter === cond;
                return (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => setConditionFilter(cond)}
                    className={`rounded px-2 py-0.5 text-[10px] font-medium transition ${
                      active
                        ? "bg-slate-200 text-slate-900"
                        : "bg-white/[0.05] text-slate-400 hover:text-white"
                    }`}
                  >
                    {cond}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 pt-0.5">
              <label
                htmlFor="fst-team-filter"
                className="shrink-0 text-[10px] text-slate-500"
              >
                FST &apos;26 Takımı:
              </label>
              <select
                id="fst-team-filter"
                value={teamFilter}
                onChange={(e) => setTeamFilter(e.target.value)}
                className="h-7 min-w-0 flex-1 rounded-md border border-white/10 bg-[#151b26] px-2 text-[11px] text-slate-200 focus:border-[#ff5500]/60 focus:outline-none"
              >
                <option value="Tümü" className="bg-[#151b26]">
                  Tüm Takımlar ({FST26_TEAMS.length})
                </option>
                {FST26_TEAMS.map((team) => (
                  <option
                    key={team.id}
                    value={team.name}
                    className="bg-[#151b26]"
                  >
                    {team.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* İlan Kartları Listesi */}
        <div className="studio-scroll flex-1 space-y-3 overflow-y-auto p-4">
          {filteredListings.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/12 bg-white/[0.02] p-6 text-center">
              <p className="text-sm font-medium text-slate-200">
                Bu filtrede henüz ilan yok.
              </p>
              <p className="mt-1 text-xs text-slate-400">
                İlk takas, satış veya yarış desteği ilanını takımınız adına
                ekleyebilirsiniz.
              </p>
              <button
                type="button"
                onClick={() => onOpenCreateForPart(selectedPartId ?? undefined)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#ff5500] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#ff661a]"
              >
                <Plus className="h-3.5 w-3.5" />
                Bu Parça İçin İlan Ver
              </button>
            </div>
          ) : (
            filteredListings.map((item) => {
              const part = PARTS_BY_ID[item.partId];
              const isOffered = offeredListingIds.has(item.id);
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-white/[0.09] bg-[#151b26] p-4 transition hover:border-white/20"
                >
                  {/* Üst Rozetler */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[10px] font-semibold ${TYPE_BADGE_STYLE[item.type]}`}
                      >
                        {item.type}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 text-[10px] font-medium ${CONDITION_BADGE_STYLE[item.condition]}`}
                      >
                        {item.condition}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] text-slate-500">
                      <Clock className="h-3 w-3" />
                      {item.postedAt}
                    </span>
                  </div>

                  {/* Başlık & Parça Adı */}
                  <h3 className="mt-2.5 text-sm font-semibold leading-snug text-white">
                    {item.title}
                  </h3>
                  {!selectedPart && (
                    <p className="mt-1 font-mono-tech text-[10px] text-slate-400">
                      Parça: <span className="text-slate-200">{part.name}</span>
                    </p>
                  )}

                  {/* Fiyat / Takas Beklentisi */}
                  <p className="mt-2 font-mono-tech text-xs font-semibold text-[#ff8447]">
                    {item.priceOrSwap}
                  </p>

                  {/* Açıklama */}
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {item.description}
                  </p>

                  {/* Teknik Özellik Etiketleri */}
                  {item.specs.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.specs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded border border-white/[0.07] bg-[#0e131b] px-2 py-0.5 font-mono-tech text-[10px] text-slate-300"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Takım Bilgisi & Aksiyon */}
                  <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
                    <div className="min-w-0 text-[11px] text-slate-400">
                      <p
                        title={FST26_TEAM_BY_NAME[item.teamName]?.university}
                        className="flex items-center gap-1.5 truncate font-medium text-slate-200"
                      >
                        <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#ff5500]" />
                        <span className="truncate">{item.teamName}</span>
                        {FST26_TEAM_BY_NAME[item.teamName] && (
                          <span className="inline-flex shrink-0 items-center gap-0.5 rounded border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 font-mono-tech text-[9px] font-semibold text-emerald-300">
                            <ShieldCheck className="h-2.5 w-2.5" />
                            FST &apos;26
                          </span>
                        )}
                      </p>
                      {FST26_TEAM_BY_NAME[item.teamName] && (
                        <p className="mt-0.5 truncate text-[10px] text-slate-400">
                          {FST26_TEAM_BY_NAME[item.teamName].university}
                        </p>
                      )}
                      <p className="mt-0.5 flex items-center gap-1 text-[10px] text-slate-500">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span>{item.city}</span>
                        <span>·</span>
                        <span>{item.contactHandle}</span>
                      </p>
                    </div>

                    {isOffered ? (
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/12 px-3 py-1.5 text-[11px] font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Teklif Gönderildi
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenOfferModal(item)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#ff5500]/45 bg-[#ff5500]/15 px-3 py-1.5 text-[11px] font-semibold text-[#ff9f6e] transition hover:bg-[#ff5500] hover:text-white"
                      >
                        <MessageSquarePlus className="h-3.5 w-3.5" />
                        Takas / İletişim
                      </button>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Alt Aksiyon */}
        <div className="border-t border-white/[0.08] bg-[#0c1017] p-4">
          <button
            type="button"
            onClick={() => onOpenCreateForPart(selectedPartId ?? undefined)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ff5500] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(255,85,0,0.22)] transition hover:bg-[#ff661a]"
          >
            <Plus className="h-4 w-4" />
            {selectedPart
              ? `${selectedPart.name} İçin İlan / Takas Ver`
              : "Yeni İlan / Takas Ver"}
          </button>
        </div>
      </aside>
    </div>
  );
}
