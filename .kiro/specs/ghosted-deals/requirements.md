# Ghosted Deals — Requirements

> Kiroween 2026 · Costume Contest category
> Product: a haunted CRM where ghosted sales deals are buried in a graveyard
> and revived with resurrection follow-up emails.
> Source of truth for scope. Kiro implements from `tasks.md` against this file.
> MVP scope is frozen — do not add features beyond what is written here.

## Glossary

- **Deal**: a sales opportunity that went dark. Fields: `id`, `company`,
  `contactName`, `amount` (USD), `lastContactDate` (ISO date),
  `status`, `createdAt`, `resurrectedAt` (nullable).
- **Buried**: a deal currently sitting in the graveyard (`status = buried`).
- **Ghosted days**: whole days elapsed since `lastContactDate`.
- **Haunting level**: severity derived from ghosted days.
  - 0–13 days: `Faint Whisper`
  - 14–29 days: `Restless Spirit`
  - 30–59 days: `Vengeful Ghost`
  - 60+ days: `Ancient Haunt`
- **Resurrected**: a deal brought back from the dead (`status = resurrected`).
- **Laid to rest**: a deal archived out of the graveyard (`status = archived`).
- **Resurrection rate**: `resurrected / (buried + resurrected)` as a percentage.
  Archived deals are excluded.

## Requirements (EARS)

### R1 — Graveyard board
- **WHEN** the user opens the app, **THE SYSTEM SHALL** display all buried
  deals as tombstone cards in a grid, sorted by ghosted days descending
  (oldest ghost first).
- **WHEN** there are no buried deals, **THE SYSTEM SHALL** show an empty
  state ("The graveyard is quiet… for now.") instead of an empty grid.

### R2 — Tombstone card
- **THE SYSTEM SHALL** show on every tombstone card: company name, contact
  name, amount (USD), last contact date, ghosted days, and haunting level.
- **WHEN** ghosted days cross a haunting-level threshold, **THE SYSTEM SHALL**
  display the new level automatically (derived, never stored).

### R3 — Add deal
- **WHEN** the user submits the add-deal form with company, contact name,
  amount, and last contact date, **THE SYSTEM SHALL** create a buried deal
  and show it on the board immediately.
- **IF** any required field is missing or amount is not a positive number,
  **THEN THE SYSTEM SHALL** reject the submission and show which field is
  invalid. No deal is created.
- **WHEN** a deal is created, **THE SYSTEM SHALL** persist it to localStorage
  immediately.

### R4 — Persistence and seed data
- **THE SYSTEM SHALL** persist all deals in localStorage under the key
  `ghosted-deals:v1`.
- **WHEN** localStorage is empty on first load, **THE SYSTEM SHALL** seed
  exactly 6 sample deals (varied companies, amounts, and ghosted-day
  ranges covering all four haunting levels).
- **WHEN** stored data is corrupt or unparsable, **THE SYSTEM SHALL** fall
  back to the seed data instead of crashing.

### R5 — Lay to rest (archive)
- **WHEN** the user chooses "Lay to Rest" on a buried deal, **THE SYSTEM
  SHALL** set its status to `archived` and remove it from the board.
- Archived deals **SHALL** remain in localStorage but never appear on the
  board or in the stats.

### R6 — Resurrect
- **WHEN** the user chooses "Resurrect" on a buried deal, **THE SYSTEM
  SHALL** set its status to `resurrected`, stamp `resurrectedAt`, and open
  the follow-up template picker.
- **WHEN** the user chooses "Bury Again" on a resurrected deal, **THE
  SYSTEM SHALL** set its status back to `buried` and clear
  `resurrectedAt`.
- Resurrected deals **SHALL** appear in a "Returned from the Dead" section
  below the board, most recently resurrected first.

### R7 — Follow-up email templates
- **WHEN** a deal is resurrected, **THE SYSTEM SHALL** offer exactly three
  email templates:
  1. **Polite Nudge** — short, friendly check-in.
  2. **Value Proposition** — one concrete reason to re-engage.
  3. **Breakup** — a graceful close-the-loop email.
- **THE SYSTEM SHALL** render the chosen template with the deal's company,
  contact first name, and amount filled in.
- **WHEN** the user clicks "Copy", **THE SYSTEM SHALL** copy the rendered
  email to the clipboard and show a "Copied" confirmation.

### R8 — Stats bar
- **THE SYSTEM SHALL** display three live stats, recomputed on every change:
  1. **Total buried value** — sum of amounts of buried deals.
  2. **Oldest ghost** — company name and ghosted days of the buried deal
     with the most ghosted days (or "—" when the board is empty).
  3. **Resurrection rate** — resurrected / (buried + resurrected) as a
     whole-number percentage (0% when there are no buried or resurrected
     deals).

### R9 — Graveyard theme
- **THE SYSTEM SHALL** use a dark graveyard theme throughout: deep
  navy/purple background, fog and moon motifs, tombstone-styled cards, and
  a ghost-green accent for primary actions and highlights.
- The theme **SHALL** be polished and consistent — this is a Costume
  Contest entry and UI quality is a judging criterion.

### R10 — Responsive and accessible (baseline)
- **THE SYSTEM SHALL** remain usable at 360px width (single column) and at
  desktop width (multi-column grid).
- **THE SYSTEM SHALL** provide labels for all form fields, visible focus
  states, and readable contrast on all text.

### R11 — No backend, no login
- **THE SYSTEM SHALL** work fully client-side with no backend, no
  authentication, and no network calls besides loading the page itself.
- **THE SYSTEM SHALL NOT** send deal data anywhere.

### R12 — Out of scope (do not build)
- No user accounts, no sharing, no notifications, no email sending, no
  search/filter/sort controls beyond the default ordering, no edit-deal
  form, no delete (archive is the only removal), no analytics.
