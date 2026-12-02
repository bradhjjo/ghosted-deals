import {
  Deal,
  totalBuriedValue,
  oldestGhost,
  resurrectionRate,
} from "@/lib/deals";

interface StatsBarProps {
  deals: Deal[];
}

const USD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function StatsBar({ deals }: StatsBarProps) {
  const buried = totalBuriedValue(deals);
  const oldest = oldestGhost(deals);
  const rate = resurrectionRate(deals);

  return (
    <div
      role="region"
      aria-label="Graveyard statistics"
      className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3"
    >
      {/* Total buried value */}
      <div className="flex flex-col items-center rounded-lg border border-purple-700/30 bg-[#17132b]/80 px-5 py-5 text-center shadow-lg">
        <span className="mb-1 text-xs font-semibold tracking-widest text-purple-400 uppercase">
          💰 Buried Value
        </span>
        <span className="text-2xl font-bold text-green-400">
          {USD.format(buried)}
        </span>
        <span className="mt-1 text-xs text-gray-500">total at stake</span>
      </div>

      {/* Oldest ghost */}
      <div className="flex flex-col items-center rounded-lg border border-purple-700/30 bg-[#17132b]/80 px-5 py-5 text-center shadow-lg">
        <span className="mb-1 text-xs font-semibold tracking-widest text-purple-400 uppercase">
          👻 Oldest Ghost
        </span>
        {oldest ? (
          <>
            <span className="text-xl font-bold text-gray-100">
              {oldest.company}
            </span>
            <span className="mt-1 text-sm text-amber-400">
              {oldest.days} {oldest.days === 1 ? "day" : "days"} haunting
            </span>
          </>
        ) : (
          <span className="text-2xl font-bold text-gray-500">—</span>
        )}
      </div>

      {/* Resurrection rate */}
      <div className="flex flex-col items-center rounded-lg border border-purple-700/30 bg-[#17132b]/80 px-5 py-5 text-center shadow-lg">
        <span className="mb-1 text-xs font-semibold tracking-widest text-purple-400 uppercase">
          ⚡ Resurrection Rate
        </span>
        <span className="text-2xl font-bold text-green-400">{rate}%</span>
        <span className="mt-1 text-xs text-gray-500">
          of active + resurrected
        </span>
      </div>
    </div>
  );
}
