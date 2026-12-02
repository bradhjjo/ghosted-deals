export type DealStatus = "buried" | "resurrected" | "archived";

export type HauntingLevel =
  "Faint Whisper" | "Restless Spirit" | "Vengeful Ghost" | "Ancient Haunt";

export interface Deal {
  id: string;
  company: string;
  contactName: string;
  amount: number; // USD, positive
  lastContactDate: string; // ISO date, YYYY-MM-DD
  status: DealStatus;
  createdAt: string; // ISO timestamp
  resurrectedAt: string | null;
}

/** Whole days elapsed since lastContactDate, minimum 0. */
export function ghostedDays(deal: Deal, today?: Date): number {
  const ref = today ?? new Date();
  const last = new Date(deal.lastContactDate);
  // Zero out time components to get a clean day diff
  const todayMs = Date.UTC(ref.getFullYear(), ref.getMonth(), ref.getDate());
  const lastMs = Date.UTC(last.getFullYear(), last.getMonth(), last.getDate());
  return Math.max(0, Math.floor((todayMs - lastMs) / (1000 * 60 * 60 * 24)));
}

/** Haunting level derived from ghosted days per R2 thresholds. */
export function hauntingLevel(days: number): HauntingLevel {
  if (days >= 60) return "Ancient Haunt";
  if (days >= 30) return "Vengeful Ghost";
  if (days >= 14) return "Restless Spirit";
  return "Faint Whisper";
}

/** Formats an ISO date string (YYYY-MM-DD) offset by N days into a new ISO date string. */
function daysAgo(n: number): string {
  const d = new Date(Date.now() - n * 24 * 60 * 60 * 1000);
  return d.toISOString().slice(0, 10);
}

/**
 * Seed data: 6 deals covering all four haunting levels.
 * Dates are computed relative to today so the levels remain correct on any run.
 *
 * Level distribution:
 *   Faint Whisper  (0–13 d)  → 5 d   — Acme Robotics
 *   Restless Spirit (14–29 d) → 18 d  — Northwind Traders
 *   Vengeful Ghost  (30–59 d) → 34 d  — Globex Corp
 *   Vengeful Ghost  (30–59 d) → 47 d  — Initech
 *   Ancient Haunt   (60+ d)   → 73 d  — Umbrella Labs
 *   Ancient Haunt   (60+ d)   → 91 d  — Hooli
 */
export const SEED_DEALS: Deal[] = [
  {
    id: "seed-1",
    company: "Acme Robotics",
    contactName: "Dana Kim",
    amount: 48000,
    lastContactDate: daysAgo(5),
    status: "buried",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    resurrectedAt: null,
  },
  {
    id: "seed-2",
    company: "Northwind Traders",
    contactName: "Marcus Lee",
    amount: 12500,
    lastContactDate: daysAgo(18),
    status: "buried",
    createdAt: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
    resurrectedAt: null,
  },
  {
    id: "seed-3",
    company: "Globex Corp",
    contactName: "Priya Nair",
    amount: 96000,
    lastContactDate: daysAgo(34),
    status: "buried",
    createdAt: new Date(Date.now() - 34 * 24 * 60 * 60 * 1000).toISOString(),
    resurrectedAt: null,
  },
  {
    id: "seed-4",
    company: "Initech",
    contactName: "Sam Ortiz",
    amount: 7200,
    lastContactDate: daysAgo(47),
    status: "buried",
    createdAt: new Date(Date.now() - 47 * 24 * 60 * 60 * 1000).toISOString(),
    resurrectedAt: null,
  },
  {
    id: "seed-5",
    company: "Umbrella Labs",
    contactName: "Grace Chen",
    amount: 120000,
    lastContactDate: daysAgo(73),
    status: "buried",
    createdAt: new Date(Date.now() - 73 * 24 * 60 * 60 * 1000).toISOString(),
    resurrectedAt: null,
  },
  {
    id: "seed-6",
    company: "Hooli",
    contactName: "Tom Becker",
    amount: 23000,
    lastContactDate: daysAgo(91),
    status: "buried",
    createdAt: new Date(Date.now() - 91 * 24 * 60 * 60 * 1000).toISOString(),
    resurrectedAt: null,
  },
];

// ── Stats helpers (R8) ──────────────────────────────────────────────────────

/** Sum of amounts for all buried deals. */
export function totalBuriedValue(deals: Deal[]): number {
  return deals
    .filter((d) => d.status === "buried")
    .reduce((sum, d) => sum + d.amount, 0);
}

/**
 * Company name and ghosted days of the buried deal with the most ghosted days.
 * Returns null when there are no buried deals.
 */
export function oldestGhost(
  deals: Deal[],
  today?: Date
): { company: string; days: number } | null {
  const buried = deals.filter((d) => d.status === "buried");
  if (buried.length === 0) return null;
  const ref = today ?? new Date();
  const oldest = buried.reduce((prev, curr) =>
    ghostedDays(curr, ref) > ghostedDays(prev, ref) ? curr : prev
  );
  return { company: oldest.company, days: ghostedDays(oldest, ref) };
}

/**
 * Resurrection rate: resurrected / (buried + resurrected) as a whole-number
 * percentage. Archived deals are excluded. Returns 0 when there are no buried
 * or resurrected deals.
 */
export function resurrectionRate(deals: Deal[]): number {
  const resurrected = deals.filter((d) => d.status === "resurrected").length;
  const buried = deals.filter((d) => d.status === "buried").length;
  const total = buried + resurrected;
  if (total === 0) return 0;
  return Math.round((resurrected / total) * 100);
}
