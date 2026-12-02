import { Deal, SEED_DEALS } from "./deals";

const STORAGE_KEY = "ghosted-deals:v1";

/**
 * Returns true when running in a browser context where localStorage is
 * available. Guards against SSR and environments without window.
 */
function isClient(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

/**
 * Loads deals from localStorage.
 *
 * - Returns seed data when storage is empty (first visit).
 * - Returns seed data when stored data is corrupt or unparsable (R4).
 * - Never throws.
 */
export function loadDeals(): Deal[] {
  if (!isClient()) return [...SEED_DEALS];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      // First visit — seed and persist
      saveDeals(SEED_DEALS);
      return [...SEED_DEALS];
    }

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      console.warn("[ghosted-deals] Corrupt storage — reseeding.");
      saveDeals(SEED_DEALS);
      return [...SEED_DEALS];
    }

    // Validate each item has the minimum required shape
    const deals = parsed as Deal[];
    for (const deal of deals) {
      if (
        typeof deal.id !== "string" ||
        typeof deal.company !== "string" ||
        typeof deal.contactName !== "string" ||
        typeof deal.amount !== "number" ||
        typeof deal.lastContactDate !== "string" ||
        typeof deal.status !== "string" ||
        typeof deal.createdAt !== "string"
      ) {
        console.warn("[ghosted-deals] Corrupt deal record — reseeding.");
        saveDeals(SEED_DEALS);
        return [...SEED_DEALS];
      }
    }

    return deals;
  } catch {
    console.warn("[ghosted-deals] Failed to parse storage — reseeding.");
    saveDeals(SEED_DEALS);
    return [...SEED_DEALS];
  }
}

/**
 * Persists the full deals array to localStorage.
 * Silently no-ops when not in a browser context.
 */
export function saveDeals(deals: Deal[]): void {
  if (!isClient()) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(deals));
  } catch (err) {
    // Storage quota exceeded or private-browsing restriction — degrade gracefully
    console.warn("[ghosted-deals] Could not save to localStorage:", err);
  }
}
