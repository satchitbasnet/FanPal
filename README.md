# Fanclub Nepal

Premium, non-explicit Nepali creator membership platform — **Milestone 01 UI prototype**.

## Stack

- Next.js App Router, TypeScript, Tailwind CSS
- Local mock data only (no Supabase, payments, or video calls yet)

## Scripts

```bash
npm run dev
npm run lint
npm run build
```

## Prototype routes

| Path | Screen |
|------|--------|
| `/` | Landing |
| `/discover` | Creator discovery + search |
| `/creators/[slug]` | Profile, exclusive previews, NPR tiers |
| `/dashboard` | Creator dashboard with labeled demo earnings |
| `/messages` | Prototype DM inbox |
| `/booking` | Prototype private call booking |

All join/pay/send/call actions are disabled or clearly marked demo.

## Notes

- Product name in this build: **Fanclub Nepal** (see `AGENTS.md`).
- `docs/PRODUCT_SPEC.md`, `docs/DATA_MODEL.md`, and `prompts/01-design-prototype.md` were not present in the workspace when the prototype was built; implementation followed `AGENTS.md` and the milestone-01 brief.
