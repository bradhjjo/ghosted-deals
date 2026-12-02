# 👻 Ghosted Deals

> **When a sales deal goes ghost, bury it in the graveyard — and bring it
> back with a resurrection follow-up.**
> Kiroween 2026 · Costume Contest entry · Built with Kiro (spec-driven)

A tiny haunted CRM for deals that went dark. Tombstones show how long each
deal has been ghosting you, and resurrecting one hands you a ready-to-send
follow-up email.

## Features (MVP — nothing more)

1. **Graveyard board** — deals as tombstone cards (company, contact,
   amount, last contact, ghosted days, haunting level), oldest ghost first.
2. **Add a deal** — company, contact, amount, last contact date.
3. **Lay to Rest / Resurrect** — archive a deal out of the graveyard, or
   bring it back from the dead.
4. **Resurrection emails** — three templates (Polite Nudge, Value
   Proposition, Breakup), rendered with the deal's details, one click to
   copy.
5. **Stats** — total buried value, oldest ghost, resurrection rate.

No backend, no login. Data lives in your browser's localStorage, seeded
with 6 sample deals on first load.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

Deploy: Vercel (default Next.js settings). Live URL: _(fill in after
first deploy)_

## How it was built with Kiro

Spec-driven development in Kiro: the spec lives in
`.kiro/specs/ghosted-deals/` (`requirements.md` in EARS format,
`design.md`, `tasks.md`), product/structure/tech rules in
`.kiro/steering/`, and a format-on-save hook in `.kiro/hooks/`.
Kiro implemented the app task by task from the spec.

## Kiroween submission checklist

- [ ] Public GitHub repo with `/.kiro` at the root (tracked — never in
      `.gitignore`) and an open-source license (MIT)
- [ ] Working app URL (Vercel)
- [ ] Demo video under 3 minutes, public on YouTube
- [ ] Description + Kiro usage write-up on Devpost
- [ ] Category: **Costume Contest**
- [ ] Submitted before **2026-12-04 14:00 PT / 16:00 CST**

## License

MIT
