# Tasks: Final Website Alignment (YS-APP-001)

**Spec:** [spec.md](./spec.md) · **Plan:** [plan.md](./plan.md)
Each task fits one implementer session, names its files, and has a verify step. `[P]` = can run in parallel with the other `[P]` tasks in its phase.

## Phase 1 — Baseline & Spec
- [x] T001 Branch `feat/062-final-website-alignment` from `origin/main` (`9aa315c`), cherry-pick PR #169 (`275f767`), update `public/.well-known/security.txt` to `mailto:sales@yorkstead.com` — verify: `git log -n 2 --oneline`
- [x] T002 Create `specs/062-final-website-alignment/{spec,plan,tasks}.md` — verify: `bun run yorkstead:check`

## Phase 2 — Public IA, Copy & Compatibility
- [x] T003 [P] Update `components/site-header.tsx` navigation and `lib/brand.ts` positioning — verify: `bun run typecheck`
- [x] T004 Update `lib/products.ts` and `app/page.tsx` for the 6-section architecture (`Introduction`, `Products`, `Custom Systems`, `Ownership`, `About`, `Contact`), Rework Flow `in-development` status, and `app/globals.css` unused animation cleanup — verify: `bun run lint && bun run typecheck`
- [x] T005 [P] Remove `public/brandon-york.vcf` and add permanent redirect `/brandon-york.vcf` -> `/card/vcard` in `next.config.ts` — verify: `bun run build`

## Phase 3 — Dependencies & Documentation Cleanup
- [x] T006 [P] Move `@neondatabase/serverless`, `pg`, `qrcode` to `devDependencies` in `package.json` and remove `docker-compose.yml` — verify: `bun run db:migrate:check`
- [x] T007 [P] Update `README.md`, `.env.example`, and `specs/INDEX.md` — verify: `git diff --check`

## Phase 4 — Tests, No-DB Runtime Verification & Close-out
- [x] T008 Update `lib/site-copy.test.ts` and expand `lib/contact.test.ts` with mocked Resend success & failure tests — verify: `bun test`
- [x] T009 Run `bun run verify`, clean no-DB build + `bun run start` route/header/redirect smoke test, and capture desktop (`1280×800`) and mobile (`390×844`) screenshots — verify: `specs/062-final-website-alignment/verification.md`
- [x] T010 Update `docs/handoffs/CURRENT.md`, commit all changes, push `feat/062-final-website-alignment`, and open reviewable PR — verify: `gh pr view`

## Handoff state
- Current task: T010 (complete)
- Last verified (commit + command): `bun run verify` PASS (52 pass, 2 skipped, 0 fail)
- Next action: Owner review and merge/deploy authorization
- Blockers: None
