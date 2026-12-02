# Tech — Ghosted Deals

## Stack (fixed)

- Next.js (App Router) + TypeScript `strict` + Tailwind CSS
- React state + localStorage — no store library, no database, no backend
- Vercel for hosting; Prettier for formatting

## Rules

- No new runtime dependencies unless a task explicitly requires one.
  Prefer platform APIs (`crypto.randomUUID()`, `navigator.clipboard`).
- TypeScript `strict` — no `any`, no `@ts-ignore`. Fix the type, don't
  suppress it.
- Dates: store ISO `YYYY-MM-DD`; compute ghosted days from `Date.now()`.
  Never store derived values (ghosted days, haunting level) — derive them.
- Money: store as a plain number (USD); format with `Intl.NumberFormat`.
- localStorage key is `ghosted-deals:v1`. Version the key — if the shape
  ever changes, bump to `v2` and migrate, never silently break old data.
- Accessibility baseline: semantic HTML, `<label>` on every field,
  `aria-live` for the copy confirmation, visible focus rings.
- Formatting is enforced by `.kiro/hooks/format-on-save.json` (Prettier).
  Do not hand-format code the hook will rewrite.
- Before finishing a task: `npm run build` must pass and the dev page
  must load without console errors.
