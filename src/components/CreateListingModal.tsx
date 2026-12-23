"use client";

import { useState } from "react";
import { PlusCircle, X } from "lucide-react";
import {
  CAR_PARTS,
  ZONE_LABEL_MAP,
  type PartId,
  type PartZoneId,
} from "@/data/carParts";
import {
  LISTING_TYPES,
  PART_CONDITIONS,
  type Listing,
  type ListingType,
  type PartCondition,
} from "@/data/mockListings";
import { FST26_TEAMS, FST26_TEAM_BY_NAME } from "@/data/fstTeams";

interface CreateListingModalProps {
  open: boolean;
  defaultPartId?: PartId;
  onClose: () => void;
  onCreateListing: (listing: Listing) => void;
}

const ZONE_ORDER: PartZoneId[] = [
  "powertrain",
  "aero",
  "suspension",
  "chassis",
  "dv",
];

export function CreateListingModal({
  open,
  defaultPartId,
  onClose,
  onCreateListing,
}: CreateListingModalProps) {
  const [partId, setPartId] = useState<PartId>(defaultPartId ?? "electric_motor");
  const [title, setTitle] = useState("");
  const [type, setType] = useState<ListingType>("Takas");
  const [condition, setCondition] = useState<PartCondition>("Test Kullanımlı");
  const [priceOrSwap, setPriceOrSwap] = useState("");
  const [selectedTeam, setSelectedTeam] = useState<string>("");
  const [customTeamName, setCustomTeamName] = useState("");
  const [city, setCity] = useState("");
  const [specsRaw, setSpecsRaw] = useState("");
  const [description, setDescription] = useState("");

  if (!open) return null;

  const resolvedTeamName =
    selectedTeam === "__other__" ? customTeamName.trim() : selectedTeam.trim();

  const handleTeamSelect = (value: string) => {
    setSelectedTeam(value);
    const matched = FST26_TEAM_BY_NAME[value];
    if (matched) {
      setCity(matched.city);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !title.trim() ||
      !resolvedTeamName ||
      !city.trim() ||
      !description.trim()
    ) {
      return;
    }

    const specs = specsRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 4);

    const matchedTeam = FST26_TEAM_BY_NAME[resolvedTeamName];
    const handleSlug = resolvedTeamName
      .toLocaleLowerCase("tr-TR")
      .replace(/\s+/g, "")
      .replace(/[^a-z0-9ğüşıöç]/g, "")
      .slice(0, 14);

    const newListing: Listing = {
      id: `lst-${Date.now()}`,
      partId,
      title: title.trim(),
      type,
      condition,
      priceOrSwap:
        priceOrSwap.trim() ||
        (type === "Satılık"
          ? "Teklif Usulü"
          : type === "Takas"
          ? "Eşdeğer EV Parça Takası"
          : "Yarış Haftası Ödünç"),
      teamName: resolvedTeamName,
      city: city.trim(),
      description: description.trim(),
      specs: specs.length > 0 ? specs : [condition, type],
      postedAt: "Az önce",
      contactHandle: matchedTeam?.handle ?? `@${handleSlug || "fsteami"}`,
    };

    onCreateListing(newListing);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="animate-modal-in studio-scroll relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/12 bg-[#10151e] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#ff5500]/40 bg-[#ff5500]/15 text-[#ff6a1a]">
              <PlusCircle className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-white">
                Yeni EV Parça İlanı / Takas
              </h2>
              <p className="text-xs text-slate-400">
                Eklediğiniz ilan 3D model üzerindeki sayacı anında günceller
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Modalı kapat"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/[0.08] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          {/* 3D Parça Seçimi */}
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-300">
              İlgili 3D Araç Parçası *
            </label>
            <select
              value={partId}
              onChange={(e) => setPartId(e.target.value as PartId)}
              className="h-9 w-full rounded-lg border border-white/10 bg-[#151b26] px-3 text-xs text-white focus:border-[#ff5500]/60 focus:outline-none"
            >
              {ZONE_ORDER.map((zoneKey) => (
                <optgroup
                  key={zoneKey}
                  label={ZONE_LABEL_MAP[zoneKey]}
                  className="bg-[#10151e] text-slate-300"
                >
                  {CAR_PARTS.filter((p) => p.zone === zoneKey).map((p) => (
                    <option key={p.id} value={p.id} className="bg-[#151b26] text-white">
                      {p.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Başlık */}
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-300">
              İlan Başlığı *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Örn: Emrax 208 HV Yedek Motor veya Karbon Endplate"
              className="h-9 w-full rounded-lg border border-white/10 bg-[#151b26] px-3 text-xs text-white placeholder:text-slate-500 focus:border-[#ff5500]/60 focus:outline-none"
            />
          </div>

          {/* Tür & Durum */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-300">
                İlan Türü
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ListingType)}
                className="h-9 w-full rounded-lg border border-white/10 bg-[#151b26] px-3 text-xs text-white focus:border-[#ff5500]/60 focus:outline-none"
              >
                {LISTING_TYPES.map((t) => (
                  <option key={t} value={t} className="bg-[#151b26]">
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-300">
                Parça Durumu
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as PartCondition)}
                className="h-9 w-full rounded-lg border border-white/10 bg-[#151b26] px-3 text-xs text-white focus:border-[#ff5500]/60 focus:outline-none"
              >
                {PART_CONDITIONS.map((c) => (
                  <option key={c} value={c} className="bg-[#151b26]">
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Fiyat / Takas */}
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-300">
              Fiyat veya Takas Beklentisi
            </label>
            <input
              type="text"
              value={priceOrSwap}
              onChange={(e) => setPriceOrSwap(e.target.value)}
              placeholder={
                type === "Satılık"
                  ? "Örn: 45.000 ₺"
                  : type === "Takas"
                  ? "Örn: Takas: Bender IMD veya Öhlins TTX25"
                  : "Örn: FS East süresince depozitolu ödünç"
              }
              className="h-9 w-full rounded-lg border border-white/10 bg-[#151b26] px-3 text-xs text-white placeholder:text-slate-500 focus:border-[#ff5500]/60 focus:outline-none"
            />
          </div>

          {/* Takım & Şehir */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-300">
                Üniversite / FST &apos;26 Takımı *
              </label>
              <select
                required
                value={selectedTeam}
                onChange={(e) => handleTeamSelect(e.target.value)}
                className="h-9 w-full rounded-lg border border-white/10 bg-[#151b26] px-2.5 text-xs text-white focus:border-[#ff5500]/60 focus:outline-none"
              >
                <option value="" className="bg-[#151b26] text-slate-400">
                  Kayıtlı FST &apos;26 takımı seçin...
                </option>
                {FST26_TEAMS.map((team) => (
                  <option
                    key={team.id}
                    value={team.name}
                    className="bg-[#151b26] text-white"
                  >
                    {team.name} — {team.university}
                  </option>
                ))}
                <option value="__other__" className="bg-[#151b26] text-amber-300">
                  Diğer Takım (Elle Gir)
                </option>
              </select>
              {selectedTeam === "__other__" && (
                <input
                  type="text"
                  required
                  value={customTeamName}
                  onChange={(e) => setCustomTeamName(e.target.value)}
                  placeholder="Takım adını yazın..."
                  className="mt-2 h-9 w-full rounded-lg border border-white/10 bg-[#151b26] px-3 text-xs text-white placeholder:text-slate-500 focus:border-[#ff5500]/60 focus:outline-none"
                />
              )}
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-300">
                Şehir *
              </label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Örn: Ankara"
                className="h-9 w-full rounded-lg border border-white/10 bg-[#151b26] px-3 text-xs text-white placeholder:text-slate-500 focus:border-[#ff5500]/60 focus:outline-none"
              />
            </div>
          </div>

          {/* Teknik Özellikler */}
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-300">
              Kısa Teknik Özellikler (virgülle ayırın)
            </label>
            <input
              type="text"
              value={specsRaw}
              onChange={(e) => setSpecsRaw(e.target.value)}
              placeholder="Örn: 600V DC, Sıvı Soğutmalı, CAN-Bus"
              className="h-9 w-full rounded-lg border border-white/10 bg-[#151b26] px-3 text-xs text-white placeholder:text-slate-500 focus:border-[#ff5500]/60 focus:outline-none"
            />
          </div>

          {/* Açıklama */}
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-300">
              Teknik Açıklama *
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Parçanın test geçmişi, ölçüm/izolasyon durumu, varsa CAD/şema paylaşım bilgisi..."
              className="w-full resize-none rounded-lg border border-white/10 bg-[#151b26] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#ff5500]/60 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-white/[0.08] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/[0.06]"
            >
              İptal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#ff5500] px-5 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,85,0,0.28)] hover:bg-[#ff661a]"
            >
              İlanı Yayınla
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
