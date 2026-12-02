"use client";

import { useEffect, useState } from "react";
import { Deal } from "@/lib/deals";
import { loadDeals, saveDeals } from "@/lib/storage";
import GraveyardBoard from "@/components/GraveyardBoard";
import DealForm from "@/components/DealForm";

export default function Home() {
  const [deals, setDeals] = useState<Deal[]>([]);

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

  function handleLayToRest(id: string) {
    setDeals((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: "archived" } : d))
    );
  }

  function handleResurrect(id: string) {
    setDeals((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              status: "resurrected",
              resurrectedAt: new Date().toISOString(),
            }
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
      </main>
    </div>
  );
}
