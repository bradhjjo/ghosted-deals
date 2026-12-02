import { Deal, ghostedDays } from "@/lib/deals";
import TombstoneCard from "./TombstoneCard";

interface GraveyardBoardProps {
  deals: Deal[];
  onLayToRest: (id: string) => void;
  onResurrect: (id: string) => void;
}

export default function GraveyardBoard({
  deals,
  onLayToRest,
  onResurrect,
}: GraveyardBoardProps) {
  const buried = [...deals.filter((d) => d.status === "buried")].sort(
    (a, b) => ghostedDays(b) - ghostedDays(a)
  );

  if (buried.length === 0) {
    return (
      <p className="py-16 text-center text-lg text-gray-400 italic">
        The graveyard is quiet… for now.
      </p>
    );
  }

  return (
    <section aria-label="Graveyard board">
      <h2 className="font-display mb-6 text-center text-3xl font-normal text-purple-300">
        🪦 The Graveyard
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {buried.map((deal) => (
          <TombstoneCard
            key={deal.id}
            deal={deal}
            onLayToRest={onLayToRest}
            onResurrect={onResurrect}
          />
        ))}
      </div>
    </section>
  );
}
