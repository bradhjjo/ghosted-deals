# Ghosted Deals — Implementation Tasks

> Kiroween 2026 · Costume Contest · Deadline: 2026-12-04 16:00 CST
> Work top to bottom. Check off each task as it is completed.
> Every task maps to requirements in `requirements.md` (R1–R12) and the
> architecture in `design.md`. Do not add scope beyond R12.
> Total: 24 tasks.

## Phase 0 — Setup

- [x] 1. Scaffold the app with `create-next-app` (Next.js App Router,
      TypeScript, Tailwind CSS, no `src/` dir, App Router only). Verify
      `npm run dev` serves the starter page.
- [x] 2. Add `.gitignore` (node_modules, `.next/`, env files, OS files).
      Confirm `.kiro/` is NOT ignored — the Kiroween submission requires
      it tracked.
- [x] 3. Install and configure Prettier (+ `prettier-plugin-tailwindcss`).
      Verify `.kiro/hooks/format-on-save.json` loads (save a `.tsx` file
      and confirm formatting applies).
- [ ] 4. Create the Vercel project and link it (`vercel link`). Do not
      deploy yet — first deploy happens in Phase 7.

## Phase 1 — Data layer

- [x] 5. Create `lib/deals.ts`: `Deal` type, `DealStatus`, `ghostedDays()`,
      `hauntingLevel()` (thresholds per R2), and the 6-deal seed data with
      dates computed relative to today so all four haunting levels appear.
      (R2, R4)
- [x] 6. Create `lib/storage.ts`: load/save `ghosted-deals:v1` in
      localStorage; on empty storage seed 6 deals; on corrupt/unparsable
      data fall back to seed data instead of crashing. (R4, R11)
- [x] 7. Add stats helpers to `lib/deals.ts`: `totalBuriedValue()`,
      `oldestGhost()`, `resurrectionRate()` per R8 definitions. (R8)

## Phase 2 — Graveyard board

- [x] 8. Build `components/GraveyardBoard.tsx`: grid of buried deals
      sorted by ghosted days descending; empty state
      ("The graveyard is quiet… for now.") when none are buried. (R1)
- [x] 9. Build `components/TombstoneCard.tsx`: company, contact, amount
      (USD), last contact date, ghosted days, haunting-level badge with
      severity color; "Lay to Rest" and "Resurrect" buttons. (R2, R5, R6)
- [x] 10. Wire the board into `app/page.tsx` with state as the single
      source of truth; confirm adding a deal re-renders the board. (R1)

## Phase 3 — Add deal

- [ ] 11. Build `components/DealForm.tsx`: fields company, contact name,
      amount, last contact date; inline validation errors; reject invalid
      submissions without creating a deal. (R3, R10)
- [ ] 12. Wire the form to state + storage: a valid submission creates a
      buried deal, persists immediately, and appears on the board. (R3, R4)

## Phase 4 — Bury / resurrect actions

- [ ] 13. Implement "Lay to Rest": sets status to `archived`, removes the
      card from the board, persists; archived deals stay out of stats. (R5)
- [ ] 14. Implement "Resurrect": sets status to `resurrected`, stamps
      `resurrectedAt`, persists, and opens the template picker modal. (R6, R7)
- [ ] 15. Build `components/ResurrectedList.tsx`: "Returned from the Dead"
      section, most recently resurrected first, each with a "Bury Again"
      button that returns the deal to `buried` and clears
      `resurrectedAt`. (R6)

## Phase 5 — Follow-up email templates

- [ ] 16. Create `lib/templates.ts`: exactly 3 templates (Polite Nudge,
      Value Proposition, Breakup) with `{{firstName}}`, `{{company}}`,
      `{{amount}}` placeholders; each under ~120 words, plain text. (R7)
- [ ] 17. Build `components/ResurrectModal.tsx`: template picker with
      live preview rendered from the deal's data. (R7)
- [ ] 18. Implement copy-to-clipboard in the modal with a visible "Copied"
      confirmation (`aria-live`). (R7, R10)

## Phase 6 — Stats, theme, and polish

- [ ] 19. Build `components/StatsBar.tsx`: total buried value, oldest
      ghost (company + days, or "—"), resurrection rate %; recompute on
      every state change. (R8)
- [ ] 20. Apply the graveyard theme per design.md §6: navy/purple
      gradient, fog + moon header, arched tombstone cards, ghost-green
      accent, severity badge colors, display font for headings. (R9)
- [ ] 21. Responsive + accessibility pass: 1-col layout at 360px, 3-col
      at desktop; labels on all fields; visible focus states; contrast
      check on all text. (R10)
- [ ] 22. Final QA: `npm run build` passes with no errors; no console
      errors on load; seed → add → resurrect → copy → lay-to-rest flow
      works end to end; reload persists state. (R1–R11)

## Phase 7 — Ship

- [ ] 23. Deploy to Vercel; verify the public URL loads, seeds 6 deals,
      and persists a test deal across reloads. Put the URL in README.md.
- [ ] 24. Record the demo video (< 3 min, public YouTube), fill in the
      Devpost submission (public GitHub URL, app URL, video, Kiro
      write-up), and submit before 2026-12-04 16:00 CST. Check every box
      in README.md's submission checklist.

## Notes for the implementing agent

- If a hook format question comes up, the reference is
  `.kiro/hooks/format-on-save.json` (Kiro `version: "v1"` schema,
  verified against kiro.dev docs 2026-12-02).
- Prettier is the only formatter; do not add ESLint configs or other
  tooling unless a task explicitly asks.
- If anything in requirements/design conflicts with a task, the
  requirement wins and the task list gets a note — never silently expand
  scope.
