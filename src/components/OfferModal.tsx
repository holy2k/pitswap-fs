"use client";

import { useState } from "react";
import { ArrowLeftRight, CheckCircle2, X } from "lucide-react";
import { PARTS_BY_ID } from "@/data/carParts";
import type { Listing } from "@/data/mockListings";
import { FST26_TEAMS } from "@/data/fstTeams";

interface OfferModalProps {
  listing: Listing | null;
  onClose: () => void;
  onSubmitOffer: (listingId: string, summary: string) => void;
}

type ProposalKind = "Parça Takası" | "Satın Alma" | "Yarış Desteği Talebi";

export function OfferModal({
  listing,
  onClose,
  onSubmitOffer,
}: OfferModalProps) {
  const [selectedTeam, setSelectedTeam] = useState<string>("");
  const [customTeamName, setCustomTeamName] = useState("");
  const [contact, setContact] = useState("");
  const [proposalKind, setProposalKind] = useState<ProposalKind>(
    listing?.type === "Satılık"
      ? "Satın Alma"
      : listing?.type === "Yarış Desteği / Ödünç"
      ? "Yarış Desteği Talebi"
      : "Parça Takası"
  );
  const [offeredPart, setOfferedPart] = useState("");
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!listing) return null;

  const part = PARTS_BY_ID[listing.partId];

  const teamName =
    selectedTeam === "__other__" ? customTeamName.trim() : selectedTeam.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName || !contact.trim()) return;
    if (proposalKind === "Parça Takası" && !offeredPart.trim()) return;

    setSubmitted(true);
    onSubmitOffer(listing.id, `${teamName} → ${listing.teamName}`);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="animate-modal-in relative z-10 w-full max-w-lg rounded-2xl border border-white/12 bg-[#10151e] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#ff5500]/40 bg-[#ff5500]/15 text-[#ff6a1a]">
              <ArrowLeftRight className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-white">
                Takas / İletişim Teklifi
              </h2>
              <p className="text-xs text-slate-400">
                Doğrudan takım sorumlusu ile bağlantı kurun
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

        {/* Hedef İlan Özeti */}
        <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#161c27] p-3.5">
          <div className="flex items-center justify-between gap-2 text-[10px]">
            <span className="font-mono-tech font-semibold text-[#ff8447]">
              {part.name}
            </span>
            <span className="text-slate-400">
              {listing.teamName} · {listing.city}
            </span>
          </div>
          <p className="mt-1 text-xs font-semibold text-white">{listing.title}</p>
          <p className="mt-1 font-mono-tech text-[11px] text-slate-300">
            {listing.priceOrSwap}
          </p>
        </div>

        {submitted ? (
          <div className="mt-5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-5 text-center">
            <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-400" />
            <h3 className="mt-2 font-display text-base font-semibold text-white">
              Teklifiniz İletildi
            </h3>
            <p className="mt-1 text-xs text-slate-300">
              <strong>{listing.teamName}</strong> ekibine ({listing.contactHandle})
              teklif detaylarınız demo akışı kapsamında kaydedildi.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 rounded-xl bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              Tamam
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-300">
                  Takım / Üniversite Adı *
                </label>
                <select
                  required
                  value={selectedTeam}
                  onChange={(e) => setSelectedTeam(e.target.value)}
                  className="h-9 w-full rounded-lg border border-white/10 bg-[#151b26] px-2.5 text-xs text-white focus:border-[#ff5500]/60 focus:outline-none"
                >
                  <option value="" className="bg-[#151b26] text-slate-400">
                    FST &apos;26 takımı seçin...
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
                  İletişim (E-posta / Tel) *
                </label>
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Örn: ev@takim.edu.tr"
                  className="h-9 w-full rounded-lg border border-white/10 bg-[#151b26] px-3 text-xs text-white placeholder:text-slate-500 focus:border-[#ff5500]/60 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-300">
                Teklif Türü
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    "Parça Takası",
                    "Satın Alma",
                    "Yarış Desteği Talebi",
                  ] as const
                ).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => setProposalKind(kind)}
                    className={`rounded-lg border px-2 py-2 text-[11px] font-medium transition ${
                      proposalKind === kind
                        ? "border-[#ff5500]/60 bg-[#ff5500]/18 text-white"
                        : "border-white/10 bg-[#151b26] text-slate-400 hover:text-white"
                    }`}
                  >
                    {kind === "Yarış Desteği Talebi" ? "Yarış Desteği" : kind}
                  </button>
                ))}
              </div>
            </div>

            {proposalKind === "Parça Takası" && (
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-300">
                  Teklif Edilen Parça *
                </label>
                <input
                  type="text"
                  required
                  value={offeredPart}
                  onChange={(e) => setOfferedPart(e.target.value)}
                  placeholder="Örn: 2x AMK Motor + nakit farkı"
                  className="h-9 w-full rounded-lg border border-white/10 bg-[#151b26] px-3 text-xs text-white placeholder:text-slate-500 focus:border-[#ff5500]/60 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-300">
                Teknik Not / Teslimat Planı
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Parça durumu, test raporları, FS East veya şehir içi elden teslim bilgisi..."
                className="w-full resize-none rounded-lg border border-white/10 bg-[#151b26] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#ff5500]/60 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-slate-300 hover:bg-white/[0.06]"
              >
                Vazgeç
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#ff5500] px-5 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,85,0,0.25)] hover:bg-[#ff661a]"
              >
                Teklifi Gönder
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
