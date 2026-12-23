"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Plus, Search, X, Zap, ArrowRight } from "lucide-react";
import {
  CAR_PARTS,
  ZONE_LABEL_MAP,
  type PartId,
} from "@/data/carParts";
import { type Listing, type ListingType } from "@/data/mockListings";
import { FST26_TEAM_BY_NAME } from "@/data/fstTeams";

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  listingTypeFilter: "Tümü" | ListingType;
  onListingTypeFilterChange: (type: "Tümü" | ListingType) => void;
  listings: Listing[];
  listingCounts: Partial<Record<PartId, number>>;
  onSelectPartFromSearch: (partId: PartId) => void;
  onOpenCreateModal: () => void;
  onOpenAllListings: () => void;
}

const QUICK_FILTERS: Array<{ value: "Tümü" | ListingType; label: string }> = [
  { value: "Tümü", label: "Tümü" },
  { value: "Takas", label: "Takas" },
  { value: "Satılık", label: "Satılık" },
  { value: "Yarış Desteği / Ödünç", label: "Yarış Desteği" },
];

export function Header({
  searchQuery,
  onSearchChange,
  listingTypeFilter,
  onListingTypeFilterChange,
  listings,
  listingCounts,
  onSelectPartFromSearch,
  onOpenCreateModal,
  onOpenAllListings,
}: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase("tr-TR");

  const { matchedParts, matchedListings } = useMemo(() => {
    if (!normalizedQuery) {
      return { matchedParts: [], matchedListings: [] };
    }

    const parts = CAR_PARTS.filter(
      (p) =>
        p.name.toLocaleLowerCase("tr-TR").includes(normalizedQuery) ||
        p.shortDesc.toLocaleLowerCase("tr-TR").includes(normalizedQuery) ||
        p.specsHint.toLocaleLowerCase("tr-TR").includes(normalizedQuery) ||
        ZONE_LABEL_MAP[p.zone]
          .toLocaleLowerCase("tr-TR")
          .includes(normalizedQuery)
    ).slice(0, 5);

    const items = listings
      .filter((l) => {
        const university = FST26_TEAM_BY_NAME[l.teamName]?.university ?? "";
        return (
          l.title.toLocaleLowerCase("tr-TR").includes(normalizedQuery) ||
          l.teamName.toLocaleLowerCase("tr-TR").includes(normalizedQuery) ||
          university.toLocaleLowerCase("tr-TR").includes(normalizedQuery) ||
          l.city.toLocaleLowerCase("tr-TR").includes(normalizedQuery) ||
          l.description.toLocaleLowerCase("tr-TR").includes(normalizedQuery) ||
          l.specs.some((s) =>
            s.toLocaleLowerCase("tr-TR").includes(normalizedQuery)
          )
        );
      })
      .slice(0, 5);

    return { matchedParts: parts, matchedListings: items };
  }, [normalizedQuery, listings]);

  const showDropdown = dropdownOpen && normalizedQuery.length > 0;

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/[0.08] bg-[#0d1118]/90 backdrop-blur-md">
      <div className="flex h-full items-center justify-between gap-3 px-3 sm:px-5">
        {/* Marka */}
        <div className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#ff5500]/40 bg-[#ff5500]/15 text-[#ff6b22] shadow-[0_0_20px_rgba(255,85,0,0.2)]">
            <Zap className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                PitSwap <span className="text-[#ff5500]">FS</span>
              </span>
              <span className="hidden rounded border border-[#ff5500]/30 bg-[#ff5500]/10 px-1.5 py-0.5 font-mono-tech text-[10px] font-semibold tracking-wider text-[#ff7a33] sm:inline-block">
                SAF EV
              </span>
            </div>
            <p className="hidden text-[11px] text-slate-400 md:block">
              Formula Student EV Parça & Takas Pazarı
            </p>
          </div>
        </div>

        {/* Anlık Arama Çubuğu */}
        <div ref={searchWrapRef} className="relative flex-1 max-w-md lg:max-w-lg">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setDropdownOpen(true);
              }}
              placeholder="Emrax, Bamocar, Bender IMD, kanat, takım ara..."
              className="h-9 w-full rounded-lg border border-white/10 bg-[#141923] pl-9 pr-8 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#ff5500]/60 focus:outline-none focus:ring-2 focus:ring-[#ff5500]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  onSearchChange("");
                  setDropdownOpen(false);
                }}
                aria-label="Aramayı temizle"
                className="absolute right-2 rounded p-0.5 text-slate-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Anlık Arama Sonuçları */}
          {showDropdown && (
            <div className="studio-scroll absolute left-0 right-0 top-11 z-50 max-h-[65vh] overflow-y-auto rounded-xl border border-white/12 bg-[#10151e] p-2 shadow-[0_18px_50px_rgba(0,0,0,0.75)]">
              {matchedParts.length === 0 && matchedListings.length === 0 ? (
                <div className="px-3 py-6 text-center text-xs text-slate-400">
                  &ldquo;{searchQuery}&rdquo; için eşleşen parça veya ilan bulunamadı.
                </div>
              ) : (
                <div className="space-y-3">
                  {matchedParts.length > 0 && (
                    <div>
                      <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        3D Araç Parçaları
                      </p>
                      <div className="space-y-0.5">
                        {matchedParts.map((part) => (
                          <button
                            key={part.id}
                            type="button"
                            onClick={() => {
                              onSelectPartFromSearch(part.id);
                              setDropdownOpen(false);
                            }}
                            className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition hover:bg-white/[0.06]"
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    part.isDV ? "bg-[#00d4ff]" : "bg-[#ff5500]"
                                  }`}
                                />
                                <span className="text-xs font-medium text-slate-100">
                                  {part.name}
                                </span>
                              </div>
                              <p className="pl-3.5 text-[11px] text-slate-400">
                                {ZONE_LABEL_MAP[part.zone]}
                              </p>
                            </div>
                            <span className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono-tech text-[11px] text-slate-300">
                              {listingCounts[part.id] ?? 0} İlan
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {matchedListings.length > 0 && (
                    <div>
                      <p className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                        Eşleşen İlanlar
                      </p>
                      <div className="space-y-0.5">
                        {matchedListings.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              onSelectPartFromSearch(item.partId);
                              setDropdownOpen(false);
                            }}
                            className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition hover:bg-white/[0.06]"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-xs font-medium text-slate-100">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-slate-400">
                                {item.teamName} · {item.city} ·{" "}
                                <span className="text-[#ff7a33]">{item.type}</span>
                              </p>
                            </div>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      onOpenAllListings();
                      setDropdownOpen(false);
                    }}
                    className="w-full rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-1.5 text-center text-[11px] font-medium text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
                  >
                    Tüm sonuçları ilan çekmecesinde aç
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Hızlı Filtreler (Masaüstü) */}
        <div className="hidden items-center gap-1 rounded-lg border border-white/[0.08] bg-[#141923] p-1 xl:flex">
          {QUICK_FILTERS.map((f) => {
            const active = listingTypeFilter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                onClick={() => onListingTypeFilterChange(f.value)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? "bg-[#ff5500] text-white shadow-sm"
                    : "text-slate-400 hover:bg-white/[0.06] hover:text-slate-100"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Ana CTA */}
        <button
          type="button"
          onClick={onOpenCreateModal}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#ff5500] px-3 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,85,0,0.28)] transition hover:bg-[#ff661a] active:scale-[0.98] sm:px-3.5 sm:text-sm"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">İlan / Takas Ver</span>
          <span className="sm:hidden">İlan Ver</span>
        </button>
      </div>
    </header>
  );
}
