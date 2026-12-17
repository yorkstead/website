# Implementation plan: Final Website Alignment (YS-APP-001)

**Spec:** [spec.md](./spec.md)

## Approach
Refine the existing Next.js App Router website in place on branch `feat/062-final-website-alignment` (branched from `origin/main` `9aa315ce4bf86b43eb99db0791809302da54a3e6` with PR #169 cherry-picked). Keep all visual tokens, components, and compatibility routes intact while aligning copy, sections, navigation, dependencies, and active documentation.

## Files and boundaries
Implementers may touch only the files listed here; anything else needs a plan update first.

| Area / file | Change | Risk |
|---|---|---|
| `public/.well-known/security.txt` | Update contact to `mailto:sales@yorkstead.com` | Low |
| `components/site-header.tsx` | 4-item navigation (`Products`, `Custom Systems`, `Ownership`, `Contact`) | Low |
| `lib/brand.ts` | Align `positioning` and `socialDescription` with Company Profile | Low |
| `lib/products.ts` | 4 products (`rework-flow` `in-development`), updated steps, custom systems, ownership models, about content; remove `pain`/`ticker` | Low |
| `app/page.tsx` | 6-section IA (`Introduction`, `Products` + `#how`, `Custom Systems`, `Ownership`, `About`, `Contact`), remove ticker/pain/founding-partner pill | Medium |
| `app/globals.css` | Remove unused `.marquee`, `.float-slow*`, `.reveal` rules | Low |
| `next.config.ts` | Add permanent redirect `/brandon-york.vcf` -> `/card/vcard` | Low |
| `public/brandon-york.vcf` | Delete stale static vCard file | Low |
| `package.json` (& `bun.lock` if needed) | Move `@neondatabase/serverless`, `pg`, `qrcode` to `devDependencies` | Low |
| `docker-compose.yml` | Delete unused file | Low |
| `README.md`, `.env.example` | Update to lean public website reality and 5 active runtime env vars | Low |
| `specs/INDEX.md`, `docs/handoffs/CURRENT.md` | Register spec 062, update next free number to 063, record verification | Low |
| `lib/site-copy.test.ts`, `lib/contact.test.ts` | Update IA/copy/redirect assertions; add mocked Resend success & failure tests | Low |
| `specs/062-final-website-alignment/*` | Spec, plan, tasks, verification record | Low |

## Data and migrations
- Schema change: none. Historical `migrations/0001`–`0024` and `bun run db:migrate:check` are preserved untouched.

## Phases and gates
1. Branch from `origin/main` + cherry-pick PR #169 + update `security.txt`.
2. Create Spec 062 artifacts (`spec.md`, `plan.md`, `tasks.md`).
3. Implement homepage, navigation, brand, CSS, and redirect updates.
4. Perform dependency, `docker-compose.yml`, and documentation cleanup.
5. Update tests, run `bun run verify`, run clean no-DB build & runtime smoke test, capture desktop/mobile screenshots, and write `verification.md`.
6. Open reviewable PR against `main` (no merge or deploy).

## Verification strategy
- Automated: `bun run verify`, `bun audit --audit-level=critical`, `git diff --check`.
- No-DB runtime: `env -u DATABASE_URL -u TEST_DATABASE_URL -u POSTGRES_URL bun run build` and `bun run start` HTTP route, redirect, header, and vCard checks.
- Visual: Desktop (`1280×800`) and mobile (`390×844`) screenshots of `/` captured in artifact directory.
- Not verifiable here: Live production Resend email delivery (no real external emails authorized); TicketWrap external demo (`/tech` redirect loop reported separately).

## Risks and rollback
- Risk: Moving dependencies to `devDependencies` could affect `bun install --frozen-lockfile` if `bun.lock` needs updating; mitigate by verifying `bun install --frozen-lockfile`.
- Rollback: Revert the PR commit or promote previous verified Vercel production deployment `dpl_EaxbjZaTfGxuVrgcAmDwY8CB5aP4`.
