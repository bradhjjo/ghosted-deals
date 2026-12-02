# Ghosted Deals — Design

> Kiroween 2026 · Costume Contest
> Companion to `requirements.md`. Kiro implements from `tasks.md`.

## 1. Overview

A single-page haunted CRM. The user keeps a graveyard of sales deals that
went dark ("ghosted"), watches them age into scarier haunting levels, and
revives chosen deals with a ready-to-send follow-up email. No backend, no
login — everything lives in the browser.

## 2. Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js (App Router) + TypeScript, `app/` directory |
| Styling | Tailwind CSS |
| State | React state + localStorage (no store library) |
| Deployment | Vercel (public URL required for submission) |
| Formatting | Prettier (enforced by `.kiro/hooks/format-on-save.json`) |
| Fonts | Google Fonts via `next/font`: a spooky display face for headings (e.g. Creepster) + a clean sans for body (e.g. Inter) |

Rules: TypeScript `strict`. No additional runtime dependencies unless a
task explicitly calls for one. No backend routes, no server actions, no
database.

## 3. Data model

```ts
type DealStatus = "buried" | "resurrected" | "archived";

interface Deal {
  id: string;            // crypto.randomUUID()
  company: string;
  contactName: string;
  amount: number;        // USD, positive
  lastContactDate: string; // ISO date, YYYY-MM-DD
  status: DealStatus;
  createdAt: string;     // ISO timestamp
  resurrectedAt: string | null;
}
```

Derived, never stored:

```ts
ghostedDays(deal, today): number        // whole days since lastContactDate, min 0
hauntingLevel(days): "Faint Whisper" | "Restless Spirit" | "Vengeful Ghost" | "Ancient Haunt"
```

Persistence: localStorage key `ghosted-deals:v1`, JSON array of `Deal`.
Load once on mount; save on every mutation. Corrupt data → reseed.

### Seed data (6 deals)

Varied companies, amounts, and ghosted-day ranges so all four haunting
levels appear on first load. Example shape (dates relative to today at
seed time — compute from `Date.now()` minus N days):

| Company | Contact | Amount | Ghosted days |
| --- | --- | --- | --- |
| Acme Robotics | Dana Kim | $48,000 | 5 |
| Northwind Traders | Marcus Lee | $12,500 | 18 |
| Globex Corp | Priya Nair | $96,000 | 34 |
| Initech | Sam Ortiz | $7,200 | 47 |
| Umbrella Labs | Grace Chen | $120,000 | 73 |
| Hooli | Tom Becker | $23,000 | 91 |

## 4. Components (`app/` + `components/`)

| Component | Responsibility |
| --- | --- |
| `app/page.tsx` | Composition: header, StatsBar, board, resurrected section, form |
| `components/GraveyardBoard.tsx` | Grid of buried deals, sorted by ghosted days desc; empty state |
| `components/TombstoneCard.tsx` | One deal: company, contact, amount, last contact, ghosted days, haunting-level badge, Lay to Rest / Resurrect buttons |
| `components/DealForm.tsx` | Add-deal form with validation (R3) |
| `components/ResurrectModal.tsx` | Template picker (3 templates), live preview, copy button |
| `components/StatsBar.tsx` | Three stats from R8 |
| `components/ResurrectedList.tsx` | "Returned from the Dead" section + Bury Again |
| `lib/deals.ts` | Deal type, seed data, ghosted-days/haunting-level math, stats helpers |
| `lib/storage.ts` | localStorage load/save + corrupt-data fallback |
| `lib/templates.ts` | The 3 email templates with `{{firstName}}`, `{{company}}`, `{{amount}}` placeholders |

State lives in `page.tsx` (single source of truth), passed down via props.
No context, no state library.

## 5. Email templates

Placeholders: `{{firstName}}` (first token of contactName), `{{company}}`,
`{{amount}}` (formatted USD).

1. **Polite Nudge** — 3–4 sentences. "Just floating this back to the top
   of your inbox…" + one-line recap of the deal.
2. **Value Proposition** — 4–5 sentences. One concrete outcome for
   `{{company}}`, one proof point, a 15-minute call ask.
3. **Breakup** — 3–4 sentences. "Should I close the loop on this?" +
   a clear, no-pressure out.

Keep each template under ~120 words. Plain text, no HTML.

## 6. UI direction

- **Palette**: background deep navy `#0a0a1f` → purple `#1b1035`
  gradient; fog as soft radial gradients; a pale moon (CSS circle) in the
  header; tombstone cards `#17132b` with stone-gray borders; ghost-green
  accent `#4ade80` for primary actions, haunting badges, and highlights.
- **Tombstone cards**: rounded-top (arched) cards, engraved-style company
  name in the display font, subtle stone texture via border/shadow only
  (no image assets).
- **Haunting levels**: badge color deepens with severity — whisper gray →
  pale green → amber → blood red.
- **Motion**: minimal — a slow fog drift and a gentle ghost float on the
  header only. No heavy animation libraries.
- **Layout**: header (title + moon + one-line pitch), stats bar, "Add a
  Deal" form (collapsible on mobile), graveyard grid (1 col mobile,
  2 col tablet, 3 col desktop), "Returned from the Dead" section, footer
  with Kiroween credit line.
- **Accessibility**: real `<label>`s, `aria-live` on copy confirmation,
  focus-visible rings, contrast-checked text.

## 7. Deployment

Vercel, default settings for a Next.js app. The public URL goes into the
Devpost submission and the README. Verify the deployed page loads, seeds
6 deals, and persists a test deal across reloads before recording the
demo video.

## 8. What is deliberately NOT in this design

No auth, no API routes, no database, no email sending, no search/filter,
no edit flow, no delete (archive only), no analytics, no tests beyond a
manual QA pass. If a task suggests any of these, it is out of scope —
see R12.
