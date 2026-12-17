# Feature: Final Website Alignment (YS-APP-001)

**Spec:** `specs/062-final-website-alignment/` · **Status:** In progress
**Owner gate:** Brandon approved YS-APP-001 Phase B direction (2026-12-16) after Phase A baseline review; merge and production deployment remain owner-gated.

## Problem and outcome
As a prospective customer visiting `yorkstead.com`, I want a clear, lean public website that leads with Yorkstead's four products, clearly positions problem-led custom systems as secondary, distinguishes product licensing from custom-code ownership, and provides a reliable contact path, so that I can evaluate Yorkstead's offerings without unverified claims or retired internal-platform clutter.

## Scope
### In scope
- Preserve PR #169 security hardening (per-IP form rate limiting, email subject CR/LF sanitization, dependency patches, `public/.well-known/security.txt`) and update `security.txt` contact to `mailto:sales@yorkstead.com`.
- Align homepage to the approved 6-section architecture:
  1. Introduction (problem-led hero, no separate ticker or pain bands)
  2. Products (`#products`, 4 products, Rework Flow badged `Live demo · In development`, concise 3-step purchase journey `#how` inside `#products`)
  3. Custom Systems (`#custom`, clearly secondary to products)
  4. Ownership (`#ownership`, perpetual product licensing + customer-owned data + hosting independence vs. client-owned custom code + reusable Yorkstead blocks licensed perpetually; no unverified portability/source/switching guarantees, no general founding-partner promo, no dollar amounts)
  5. About (`#about`, founder operations/manufacturing background and Company Profile principles; resolves `/about` and `/brandon-york` redirects)
  6. Contact (`#contact`, existing form with Resend email delivery, explicit failure fallback, `sales@yorkstead.com`, `720-460-9281`)
- Update header navigation to `Products`, `Custom Systems`, `Ownership`, `Contact`.
- Preserve existing visual identity, brand assets, responsive behavior, theme support, `/privacy`, `/card`, `/c`, `/connect`, `/card/vcard`, `/connect/vcard`, `/nonprofit`, `/sw.js`, `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, and retired-route redirects.
- Replace stale `public/brandon-york.vcf` with a permanent redirect to `/card/vcard`.
- Move tooling-only dependencies (`@neondatabase/serverless`, `pg`, `qrcode` and their `@types/*` if dev-only) to `devDependencies` while preserving `migrations/` and `db:migrate:check`.
- Remove unused `docker-compose.yml` (verified zero references).
- Update `README.md`, `.env.example`, `specs/INDEX.md`, and `docs/handoffs/CURRENT.md`.

### Out of scope (non-goals)
- Fifth-version rewrite, new CMS, internal dashboard, customer portal, CRM, or database-backed lead storage.
- Editing Notion business records, Vercel environment variables, production database, or external product repositories (e.g., TicketWrap `/tech` redirect loop is reported separately).
- Publishing dollar pricing or making unverified one-click lossless migration / complete source-delivery promises (deferred to YS-PROD-001).
- Merging or deploying to production.

## Acceptance criteria
- AC1 — Homepage renders the 6 approved sections in order (`Introduction`, `Products`, `Custom Systems`, `Ownership`, `About`, `Contact`) with no separate ticker or pain bands, and header navigation links to `Products`, `Custom Systems`, `Ownership`, and `Contact`.
- AC2 — All 4 products (`Estate Closeout`, `TicketWrap`, `Yard Pass`, `Rework Flow`) are displayed with verified demo and walkthrough links; `Rework Flow` is distinguished as `in-development` (`Live demo · In development`) while `Estate Closeout`, `TicketWrap`, and `Yard Pass` are `available` (`Live demo available`); no unverified "No login, no sales call" or "hit Reset anytime" claims appear.
- AC3 — Ownership section explicitly distinguishes perpetual product licensing (with customer-owned data and hosting independence) from custom-system client-owned code (with reusable Yorkstead blocks licensed perpetually inside the client app), without unverified one-click lossless migration, complete source delivery, unrestricted switching, general founding-partner promo, or dollar amounts.
- AC4 — All retired-page redirects in `next.config.ts` (including `/about` and `/brandon-york` -> `/#about`) resolve to actual sections; `/brandon-york.vcf` redirects permanently to `/card/vcard`; `/c`, `/connect`, `/card`, `/card/vcard`, `/connect/vcard`, `/nonprofit`, `/privacy`, `/sw.js`, and `/.well-known/security.txt` (`mailto:sales@yorkstead.com`) work as expected.
- AC5 — Tooling-only dependencies (`@neondatabase/serverless`, `pg`, `qrcode`) are moved to `devDependencies`; `docker-compose.yml` is removed; `README.md`, `.env.example`, `specs/INDEX.md`, and `docs/handoffs/CURRENT.md` match actual behavior; historical `migrations/` (`0001`–`0024`) and `db:migrate:check` remain intact.
- AC6 — `bun run verify` passes, clean no-database `bun run build` and `bun run start` smoke checks pass, mocked contact email success and failure paths pass tests, and desktop/mobile screenshots are captured for owner review.

## Constraints and compatibility
- Existing behavior to preserve: Next.js App Router, Tailwind v4 dark-first theme, `ThemeToggle`, `BrandMark`, `YorksteadAppIcon`, Resend-only contact/nonprofit forms, all printed QR/card/vCard compatibility routes, `/nonprofit`, `/privacy`, `/sw.js`, security headers/CSP.
- Data, money, and security rules that apply (see `AGENTS.md`): No database access in public site runtime, no advertising trackers, no dollar amounts on homepage, no `hello@yorkstead.com`, only `sales@yorkstead.com` and `720-460-9281`.
- Owner-gated effects: Merge, production deployment, real email submissions, Vercel env changes, DB operations.
- Rollback: Revert PR #171 (or whichever PR number is opened) or promote previous verified Vercel production deployment `dpl_EaxbjZaTfGxuVrgcAmDwY8CB5aP4` (`2ad764ca96ff6750cb9ae7e91d7e2dc461f1275f`).

## Decision register
| ID | Decision | Status | Source |
|---|---|---|---|
| D1 | Cherry-pick PR #169 onto `origin/main` (`9aa315c`) and set `security.txt` contact to `mailto:sales@yorkstead.com` | Approved | Brandon (2026-12-16) |
| D2 | Use 6-section homepage IA + 4-item nav (`Products`, `Custom Systems`, `Ownership`, `Contact`); remove ticker & pain bands | Approved | Brandon (2026-12-16) |
| D3 | Badge Rework Flow as `in-development` (`Live demo · In development`); retain `cal.com/yorkstead/rework-flow-demo` subject to owner confirmation | Approved (subject to confirmation) | Brandon (2026-12-16) |
| D4 | Distinguish product licensing vs. custom-system code ownership; remove unverified portability/founding-partner/login-free claims and dollar amounts | Approved | Brandon (2026-12-16) |
| D5 | Move `@neondatabase/serverless`, `pg`, `qrcode` to `devDependencies`; redirect `/brandon-york.vcf` -> `/card/vcard`; remove `docker-compose.yml` | Approved | Brandon (2026-12-16) |
