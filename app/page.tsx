"use client";

import { useEffect, useState } from "react";
import { Deal } from "@/lib/deals";
import { loadDeals, saveDeals } from "@/lib/storage";
import GraveyardBoard from "@/components/GraveyardBoard";
import DealForm from "@/components/DealForm";
import ResurrectedList from "@/components/ResurrectedList";
import ResurrectModal from "@/components/ResurrectModal";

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
    <div className="min-h-screen bg-[#0a0a1f] text-gray-100">
      <header className="border-b border-gray-700/50 bg-[#0a0a1f]/80 px-6 py-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-green-400">
          👻 Ghosted Deals
        </h1>
        <p className="mt-2 text-gray-400">
          When a deal goes dark, bury it — then bring it back from the dead.
        </p>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-10">
          <DealForm onAddDeal={handleAddDeal} />
        </div>

        <GraveyardBoard
          deals={deals}
          onLayToRest={handleLayToRest}
          onResurrect={handleResurrect}
        />

        <ResurrectedList deals={deals} onBuryAgain={handleBuryAgain} />
      </main>

      {modalDeal && (
        <ResurrectModal deal={modalDeal} onClose={() => setModalDeal(null)} />
      )}
    </div>
  );
}
