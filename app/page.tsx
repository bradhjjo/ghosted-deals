"use client";

import { useEffect, useState } from "react";
import { Deal } from "@/lib/deals";
import { loadDeals, saveDeals } from "@/lib/storage";
import GraveyardBoard from "@/components/GraveyardBoard";
import DealForm from "@/components/DealForm";
import ResurrectedList from "@/components/ResurrectedList";
import ResurrectModal from "@/components/ResurrectModal";
import StatsBar from "@/components/StatsBar";

export default function Home() {
  const [deals, setDeals] = useState<Deal[]>([]);
  // The deal whose template picker is currently open (null = closed)
  const [modalDeal, setModalDeal] = useState<Deal | null>(null);

  // Load from localStorage on mount (client-only)
  useEffect(() => {
    setDeals(loadDeals());
  }, []);

  // Persist to localStorage whenever deals change (skip the initial empty state)
  useEffect(() => {
    if (deals.length > 0) {
      saveDeals(deals);
    }
  }, [deals]);

  // R5 — sets status to archived, removes from board; archived deals stay out of stats
  function handleLayToRest(id: string) {
    setDeals((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: "archived" } : d))
    );
  }

  // R6 — sets status to resurrected, stamps resurrectedAt, opens template picker
  function handleResurrect(id: string) {
    setDeals((prev) => {
      const updated = prev.map((d) =>
        d.id === id
          ? {
              ...d,
              status: "resurrected" as const,
              resurrectedAt: new Date().toISOString(),
            }
          : d
      );
      // Open the modal for the deal that was just resurrected
      const resurrected = updated.find((d) => d.id === id) ?? null;
      setModalDeal(resurrected);
      return updated;
    });
  }

  // R6 — returns a resurrected deal to buried, clears resurrectedAt
  function handleBuryAgain(id: string) {
    setDeals((prev) =>
      prev.map((d) =>
        d.id === id
          ? { ...d, status: "buried" as const, resurrectedAt: null }
          : d
      )
    );
  }

  function handleAddDeal(deal: Deal) {
    setDeals((prev) => [...prev, deal]);
  }

  return (
    <div className="min-h-screen text-gray-100">
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <header className="relative overflow-hidden border-b border-purple-900/40 px-6 pt-12 pb-10 text-center">
        {/* Fog layers */}
        <div
          aria-hidden="true"
          className="fog-layer pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[radial-gradient(ellipse_120%_60%_at_50%_100%,rgba(100,80,180,0.18)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="fog-layer pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-[radial-gradient(ellipse_80%_40%_at_30%_100%,rgba(74,222,128,0.07)_0%,transparent_70%)] [animation-delay:7s]"
        />

        {/* Moon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-6 right-10 hidden h-16 w-16 rounded-full bg-[#f5f0d8] shadow-[0_0_40px_12px_rgba(245,240,216,0.25),0_0_80px_30px_rgba(245,240,216,0.1)] sm:block"
        />

        {/* Title */}
        <div className="relative z-10">
          <h1 className="font-display text-5xl font-normal tracking-wide text-green-400 sm:text-6xl">
            <span className="ghost-float inline-block">👻</span> Ghosted Deals
          </h1>
          <p className="mt-3 text-base text-purple-300/80">
            When a deal goes dark, bury it in the graveyard — then bring it back
            from the dead.
          </p>
        </div>
      </header>

      {/* ── Main ────────────────────────────────────────────────────────── */}
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Stats — recomputed on every state change via props */}
        <StatsBar deals={deals} />

        {/* Add deal form */}
        <div className="mb-10">
          <DealForm onAddDeal={handleAddDeal} />
        </div>

        {/* Graveyard grid */}
        <GraveyardBoard
          deals={deals}
          onLayToRest={handleLayToRest}
          onResurrect={handleResurrect}
        />

        {/* Resurrected section */}
        <ResurrectedList deals={deals} onBuryAgain={handleBuryAgain} />
      </main>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="mt-auto border-t border-purple-900/30 py-6 text-center text-xs text-gray-600">
        Built for Kiroween 2026 · Haunted CRM · No souls were harmed
      </footer>

      {/* Template picker modal */}
      {modalDeal && (
        <ResurrectModal deal={modalDeal} onClose={() => setModalDeal(null)} />
      )}
    </div>
  );
}
