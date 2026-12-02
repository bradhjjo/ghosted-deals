import { Deal, ghostedDays, hauntingLevel, HauntingLevel } from "@/lib/deals";

interface TombstoneCardProps {
  deal: Deal;
  onLayToRest: (id: string) => void;
  onResurrect: (id: string) => void;
}

const BADGE_STYLES: Record<HauntingLevel, string> = {
  "Faint Whisper": "bg-gray-500/20 text-gray-300 border-gray-500/40",
  "Restless Spirit": "bg-green-500/20 text-green-300 border-green-500/40",
  "Vengeful Ghost": "bg-amber-500/20 text-amber-300 border-amber-500/40",
  "Ancient Haunt": "bg-red-700/20 text-red-400 border-red-700/40",
};

const USD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function TombstoneCard({
  deal,
  onLayToRest,
  onResurrect,
}: TombstoneCardProps) {
  const days = ghostedDays(deal);
  const level = hauntingLevel(days);
  const badgeStyle = BADGE_STYLES[level];

  return (
    <article
      className="flex flex-col gap-3 rounded-t-[40%] border border-gray-600/40 bg-[#17132b] px-5 pt-7 pb-5 shadow-lg"
      aria-label={`${deal.company} tombstone`}
    >
      {/* Company name — engraved style */}
      <h2 className="text-center font-mono text-lg font-bold tracking-widest text-gray-100 uppercase">
        {deal.company}
      </h2>

      {/* Divider */}
      <div className="mx-auto h-px w-3/4 bg-gray-600/50" />

      {/* Deal details */}
      <dl className="flex flex-col gap-1 text-sm text-gray-300">
        <div className="flex justify-between">
          <dt className="text-gray-500">Contact</dt>
          <dd>{deal.contactName}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-gray-500">Amount</dt>
          <dd className="font-semibold text-green-400">
            {USD.format(deal.amount)}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-gray-500">Last contact</dt>
          <dd>{deal.lastContactDate}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-gray-500">Ghosted</dt>
          <dd>
            {days} {days === 1 ? "day" : "days"}
          </dd>
        </div>
      </dl>

      {/* Haunting-level badge */}
      <div className="flex justify-center">
        <span
          className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${badgeStyle}`}
        >
          {level}
        </span>
      </div>

      {/* Action buttons */}
      <div className="mt-1 flex gap-2">
        <button
          type="button"
          onClick={() => onLayToRest(deal.id)}
          className="flex-1 rounded border border-gray-600/50 bg-gray-700/40 px-3 py-1.5 text-xs text-gray-300 transition-colors hover:bg-gray-700/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400"
        >
          Lay to Rest
        </button>
        <button
          type="button"
          onClick={() => onResurrect(deal.id)}
          className="flex-1 rounded border border-green-600/50 bg-green-700/20 px-3 py-1.5 text-xs text-green-300 transition-colors hover:bg-green-700/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
        >
          Resurrect
        </button>
      </div>
    </article>
  );
}
