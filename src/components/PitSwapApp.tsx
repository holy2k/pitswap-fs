"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { CheckCircle2, Zap } from "lucide-react";
import {
  PARTS_BY_ID,
  ZONES,
  type PartId,
  type ZoneId,
} from "@/data/carParts";
import {
  INITIAL_LISTINGS,
  type Listing,
  type ListingType,
} from "@/data/mockListings";
import { Header } from "./Header";
import { ZoneControlPanel } from "./ZoneControlPanel";
import { ViewportHud } from "./ViewportHud";
import { ListingsDrawer } from "./ListingsDrawer";
import { OfferModal } from "./OfferModal";
import { CreateListingModal } from "./CreateListingModal";

function StudioLoadingFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#0a0c10]">
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-[#ff5500]/35 bg-[#ff5500]/10">
        <Zap className="h-7 w-7 animate-pulse text-[#ff5500]" />
      </div>
      <p className="mt-4 font-display text-sm font-semibold text-slate-100">
        3D EV Stüdyosu Yükleniyor...
      </p>
      <p className="mt-1 font-mono-tech text-[11px] text-slate-500">
        WebGL sahnesi & parça geometrileri hazırlanıyor
      </p>
    </div>
  );
}

const CarScene = dynamic(() => import("./scene/CarScene"), {
  ssr: false,
  loading: () => <StudioLoadingFallback />,
});

const OVERVIEW_ZONE = ZONES[0];

export function PitSwapApp() {
  const [activeZone, setActiveZone] = useState<ZoneId>("overview");
  const [hoveredPartId, setHoveredPartId] = useState<PartId | null>(null);
  const [selectedPartId, setSelectedPartId] = useState<PartId | null>(null);
  const [mobileSelectedPartId, setMobileSelectedPartId] =
    useState<PartId | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);

  const [dvEnabled, setDvEnabled] = useState(false);
  const [manualXRay, setManualXRay] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [listingTypeFilter, setListingTypeFilter] = useState<
    "Tümü" | ListingType
  >("Tümü");

  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [offeredListingIds, setOfferedListingIds] = useState<Set<string>>(
    () => new Set()
  );
  const [offerModalListing, setOfferModalListing] = useState<Listing | null>(
    null
  );
  const [createModalState, setCreateModalState] = useState<{
    open: boolean;
    defaultPartId?: PartId;
  }>({ open: false });

  const [cameraState, setCameraState] = useState<{
    pos: [number, number, number];
    target: [number, number, number];
    transitionKey: number;
  }>({
    pos: OVERVIEW_ZONE.cameraPosition,
    target: OVERVIEW_ZONE.cameraTarget,
    transitionKey: 0,
  });

  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const listingCounts = useMemo(() => {
    const counts: Partial<Record<PartId, number>> = {};
    for (const item of listings) {
      counts[item.partId] = (counts[item.partId] ?? 0) + 1;
    }
    return counts;
  }, [listings]);

  const autoXRayActive =
    activeZone === "powertrain" || activeZone === "chassis";

  const focusCamera = useCallback(
    (pos: [number, number, number], target: [number, number, number]) => {
      setCameraState((prev) => ({
        pos,
        target,
        transitionKey: prev.transitionKey + 1,
      }));
    },
    []
  );

  const handleSelectZone = useCallback(
    (zoneId: ZoneId) => {
      setActiveZone(zoneId);
      setMobileSelectedPartId(null);
      const zone = ZONES.find((z) => z.id === zoneId) ?? OVERVIEW_ZONE;
      focusCamera(zone.cameraPosition, zone.cameraTarget);
    },
    [focusCamera]
  );

  const handleFocusAndOpenPart = useCallback(
    (partId: PartId) => {
      const part = PARTS_BY_ID[partId];
      if (!part) return;
      if (part.isDV) {
        setDvEnabled(true);
      }
      setSelectedPartId(partId);
      setMobileSelectedPartId(null);
      setDrawerOpen(true);
      focusCamera(part.cameraPosition, part.cameraTarget);
    },
    [focusCamera]
  );

  const handlePartInteract = useCallback(
    (partId: PartId, isTouch: boolean) => {
      const part = PARTS_BY_ID[partId];
      if (!part) return;

      if (isTouch) {
        if (mobileSelectedPartId === partId) {
          handleFocusAndOpenPart(partId);
        } else {
          setMobileSelectedPartId(partId);
          setSelectedPartId(partId);
          focusCamera(part.cameraPosition, part.cameraTarget);
        }
        return;
      }

      handleFocusAndOpenPart(partId);
    },
    [mobileSelectedPartId, handleFocusAndOpenPart, focusCamera]
  );

  const handleClearSelection = useCallback(() => {
    setMobileSelectedPartId(null);
    if (!drawerOpen) {
      setSelectedPartId(null);
    }
  }, [drawerOpen]);

  const handleToggleDV = useCallback(() => {
    setDvEnabled((prev) => {
      const next = !prev;
      if (!next) {
        if (selectedPartId && PARTS_BY_ID[selectedPartId]?.isDV) {
          setSelectedPartId(null);
        }
        if (mobileSelectedPartId && PARTS_BY_ID[mobileSelectedPartId]?.isDV) {
          setMobileSelectedPartId(null);
        }
      }
      showToast(
        next
          ? "Otonom (DV) donanımı görünür hale getirildi."
          : "Otonom (DV) katmanı gizlendi."
      );
      return next;
    });
  }, [selectedPartId, mobileSelectedPartId, showToast]);

  const handleToggleXRay = useCallback(() => {
    setManualXRay((prev) => {
      const next = !prev;
      showToast(
        next ? "X-Ray görünümü manuel olarak açıldı." : "Manuel X-Ray kapatıldı."
      );
      return next;
    });
  }, [showToast]);

  const handleResetView = useCallback(() => {
    setActiveZone("overview");
    setManualXRay(false);
    setHoveredPartId(null);
    setMobileSelectedPartId(null);
    if (!drawerOpen) {
      setSelectedPartId(null);
    }
    focusCamera(OVERVIEW_ZONE.cameraPosition, OVERVIEW_ZONE.cameraTarget);
  }, [drawerOpen, focusCamera]);

  const handleOpenAllListings = useCallback(() => {
    setSelectedPartId(null);
    setDrawerOpen(true);
  }, []);

  const handleCreateListing = useCallback(
    (newListing: Listing) => {
      setListings((prev) => [newListing, ...prev]);
      const part = PARTS_BY_ID[newListing.partId];
      if (part.isDV) {
        setDvEnabled(true);
      }
      setSelectedPartId(newListing.partId);
      setDrawerOpen(true);
      focusCamera(part.cameraPosition, part.cameraTarget);
      showToast(`"${part.name}" için yeni ilanınız eklendi.`);
    },
    [focusCamera, showToast]
  );

  const handleSubmitOffer = useCallback(
    (listingId: string, summary: string) => {
      setOfferedListingIds((prev) => {
        const next = new Set(prev);
        next.add(listingId);
        return next;
      });
      showToast(`Teklif gönderildi: ${summary}`);
    },
    [showToast]
  );

  const activeSceneSelectedId = mobileSelectedPartId ?? selectedPartId;

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#0a0c10]">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        listingTypeFilter={listingTypeFilter}
        onListingTypeFilterChange={(type) => {
          setListingTypeFilter(type);
          if (!drawerOpen) {
            setDrawerOpen(true);
          }
        }}
        listings={listings}
        listingCounts={listingCounts}
        onSelectPartFromSearch={handleFocusAndOpenPart}
        onOpenCreateModal={() =>
          setCreateModalState({
            open: true,
            defaultPartId: selectedPartId ?? undefined,
          })
        }
        onOpenAllListings={handleOpenAllListings}
      />

      <main className="relative flex min-h-0 flex-1 overflow-hidden">
        <ZoneControlPanel
          activeZone={activeZone}
          dvEnabled={dvEnabled}
          hoveredPartId={hoveredPartId}
          selectedPartId={activeSceneSelectedId}
          listingCounts={listingCounts}
          mobileOpen={mobilePanelOpen}
          onCloseMobile={() => setMobilePanelOpen(false)}
          onToggleMobile={() => setMobilePanelOpen((p) => !p)}
          onSelectZone={handleSelectZone}
          onHoverPart={setHoveredPartId}
          onClickPart={handleFocusAndOpenPart}
        />

        {/* Merkez 3D Stüdyo Alanı */}
        <section className="relative min-w-0 flex-1 overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#151b26_0%,#0a0c10_72%)]">
          <CarScene
            activeZone={activeZone}
            manualXRay={manualXRay}
            dvEnabled={dvEnabled}
            hoveredPartId={hoveredPartId}
            selectedPartId={activeSceneSelectedId}
            listingCounts={listingCounts}
            cameraPos={cameraState.pos}
            cameraTarget={cameraState.target}
            transitionKey={cameraState.transitionKey}
            onHoverChange={setHoveredPartId}
            onPartInteract={handlePartInteract}
            onClearSelection={handleClearSelection}
          />

          <ViewportHud
            activeZone={activeZone}
            dvEnabled={dvEnabled}
            manualXRay={manualXRay}
            autoXRayActive={autoXRayActive}
            totalListingsCount={listings.length}
            mobileSelectedPartId={mobileSelectedPartId}
            mobileSelectedCount={
              mobileSelectedPartId
                ? listingCounts[mobileSelectedPartId] ?? 0
                : 0
            }
            onToggleDV={handleToggleDV}
            onToggleXRay={handleToggleXRay}
            onResetView={handleResetView}
            onOpenAllListings={handleOpenAllListings}
            onOpenMobileSelectedPart={() => {
              if (mobileSelectedPartId) {
                handleFocusAndOpenPart(mobileSelectedPartId);
              }
            }}
            onDismissMobileSelected={() => setMobileSelectedPartId(null)}
          />
        </section>
      </main>

      {/* Sağ İlan Çekmecesi */}
      <ListingsDrawer
        open={drawerOpen}
        selectedPartId={selectedPartId}
        listings={listings}
        listingTypeFilter={listingTypeFilter}
        searchQuery={searchQuery}
        offeredListingIds={offeredListingIds}
        onListingTypeFilterChange={setListingTypeFilter}
        onShowAllParts={() => setSelectedPartId(null)}
        onClose={() => setDrawerOpen(false)}
        onOpenOfferModal={(listing) => setOfferModalListing(listing)}
        onOpenCreateForPart={(partId) =>
          setCreateModalState({ open: true, defaultPartId: partId })
        }
      />

      {/* Takas / İletişim Modalı */}
      <OfferModal
        key={offerModalListing?.id ?? "offer-closed"}
        listing={offerModalListing}
        onClose={() => setOfferModalListing(null)}
        onSubmitOffer={handleSubmitOffer}
      />

      {/* Yeni İlan Oluşturma Modalı */}
      <CreateListingModal
        key={`${createModalState.open}-${createModalState.defaultPartId ?? "none"}`}
        open={createModalState.open}
        defaultPartId={createModalState.defaultPartId}
        onClose={() => setCreateModalState({ open: false })}
        onCreateListing={handleCreateListing}
      />

      {/* Bildirim Toast */}
      {toast && (
        <div className="animate-toast-in fixed bottom-5 left-1/2 z-[70] flex items-center gap-2 rounded-full border border-emerald-500/35 bg-[#101824]/95 px-4 py-2 text-xs font-medium text-emerald-100 shadow-[0_12px_35px_rgba(0,0,0,0.75)] backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
