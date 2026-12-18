# Project instructions — Fanclub Nepal

You are building a Nepali creator membership platform for adult Instagram models, fashion/lifestyle creators, and other non-explicit content creators.

## Tech
- Next.js App Router, TypeScript, Tailwind CSS.
- Supabase Auth/PostgreSQL for database and identity (introduced after UI prototype).
- Cloudflare Stream for private videos; private object storage for photos.
- Daily SDK for scheduled 1:1 calls (after core memberships).
- Nepali payments only after explicit merchant/provider approval and sandbox integration.

## Working method
- Implement **only the requested milestone**, with small understandable changes and no speculative dependencies.
- Begin by stating your plan and affected files; finish with what changed, tests run, and anything incomplete.
- Prefer strict TypeScript, semantic HTML, accessible components, reusable data models, responsive mobile-first UI.
- For UI prototype: use clear local mock data; do not claim money was paid or a real call was started.
- Do not use Passes or OnlyFans intellectual property, code, screenshots, trademarks, imagery or visually identical branding.
- Never hardcode API keys or secrets; use env vars and gitignore local env files.
- Use integer paisa for all NPR amounts. Compute pricing and authorization on the server, never trust the client.
- Use server-side authorization and RLS for database read/write paths. Deny access by default; add negative permission tests.
- Private media must use short-lived authorized delivery tokens/URLs. Never store private content in `public/`.
- All calls must be scheduled, use private rooms and short-lived participant-specific access tokens, and offer block/report/end-call controls.
- Calls and DMs must never promise unlimited access. Creators choose their availability and tier entitlements.
- The platform is **non-explicit**: prohibit nudity, explicit sexual content, sexual services, exploitation, harassment, nonconsensual intimate material, and minors participating as creators/fans in the initial pilot. Enforce rules across private content, chat and calls.
- No paid production functionality before testing payment verification, idempotency, refunds, moderation, creator KYC/age verification and applicable legal obligations.

## Definition of done
- `npm run lint` and `npm run build` succeed (unless blocked by explicitly documented missing setup).
- All UI controls have defined behavior; unimplemented actions are clearly labeled disabled/demo.
- No exposed privileged credentials, private media or unauthenticated access to paid content.
- Important user paths and denial paths have tests where implemented.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
