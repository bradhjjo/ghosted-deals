import { Deal } from "@/lib/deals";

interface ResurrectedListProps {
  deals: Deal[];
  onBuryAgain: (id: string) => void;
}

const USD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function ResurrectedList({
  deals,
  onBuryAgain,
}: ResurrectedListProps) {
  // Most recently resurrected first (R6)
  const resurrected = [...deals.filter((d) => d.status === "resurrected")].sort(
    (a, b) => {
      const aTime = a.resurrectedAt ? new Date(a.resurrectedAt).getTime() : 0;
      const bTime = b.resurrectedAt ? new Date(b.resurrectedAt).getTime() : 0;
      return bTime - aTime;
    }
  );

  if (resurrected.length === 0) return null;

  return (
    <section aria-label="Returned from the Dead" className="mt-12">
      <h2 className="font-display mb-6 text-center text-3xl font-normal text-green-400">
        💀 Returned from the Dead
      </h2>

      <ul className="flex flex-col gap-3">
        {resurrected.map((deal) => (
          <li
            key={deal.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-green-700/30 bg-[#17132b] px-5 py-4 shadow"
          >
            <div className="flex flex-wrap gap-x-6 gap-y-1">
              <span className="font-semibold text-gray-100">
                {deal.company}
              </span>
              <span className="text-sm text-gray-400">{deal.contactName}</span>
              <span className="text-sm font-semibold text-green-400">
                {USD.format(deal.amount)}
              </span>
              {deal.resurrectedAt && (
                <span className="text-xs text-gray-500">
                  Resurrected{" "}
                  {new Date(deal.resurrectedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => onBuryAgain(deal.id)}
              className="rounded border border-gray-600/50 bg-gray-700/30 px-4 py-1.5 text-xs font-medium text-gray-300 transition-colors hover:bg-gray-700/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400"
            >
              Bury Again
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
