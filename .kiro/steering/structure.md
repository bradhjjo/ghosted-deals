# Structure — Ghosted Deals

## Repo layout

```
ghosted-deals/
├── .kiro/
│   ├── specs/ghosted-deals/   # requirements.md, design.md, tasks.md
│   ├── steering/              # product.md, structure.md, tech.md
│   └── hooks/                 # format-on-save.json
├── app/
│   ├── page.tsx               # composition + single source of state
│   ├── layout.tsx             # fonts, metadata, theme shell
│   └── globals.css            # Tailwind + theme tokens
├── components/
│   ├── GraveyardBoard.tsx
│   ├── TombstoneCard.tsx
│   ├── DealForm.tsx
│   ├── ResurrectModal.tsx
│   ├── ResurrectedList.tsx
│   └── StatsBar.tsx
├── lib/
│   ├── deals.ts               # types, seed data, derived math, stats
│   ├── storage.ts             # localStorage load/save
│   └── templates.ts           # the 3 email templates
├── README.md
└── .gitignore                 # NEVER ignore .kiro/
```

## Rules

- State lives in `app/page.tsx` only; components receive props. No
  context providers, no state library.
- `lib/` holds pure logic only — no JSX, no browser APIs except
  localStorage in `storage.ts`.
- One component per file; file name matches the exported component.
- Do not create `app/api/`, server actions, or any backend code.
