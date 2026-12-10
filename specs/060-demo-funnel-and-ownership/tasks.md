# Tasks: 060 Zero-Friction Demo Funnel & True Ownership Options

- [x] **T00** Fetch `origin/main` (`c94e3218d1a35ac8c44358438ab55ed9fa554b46`), create branch `feat/060-demo-funnel-ownership`, and install dependencies (`bun install --frozen-lockfile`).
- [x] **T01** Create `specs/060-demo-funnel-and-ownership/spec.md`.
- [x] **T02** Create `specs/060-demo-funnel-and-ownership/plan.md`.
- [x] **T03** Create `specs/060-demo-funnel-and-ownership/tasks.md`.
- [x] **T04** Update `lib/products.ts` (`Estate Closeout` & `TicketWrap` `available` with live demos + walkthroughs; `Yard Pass` & `Rework Flow` `coming-soon` with walkthroughs only, rental equipment check-ins & cross-docking copy; `demoFunnelNote`, `customBuildCallout`, 3-step `steps`, `dealIntro`, `hostingOptions`, `zeroLockIn`).
- [x] **T05** Update `components/site-header.tsx` (`Products`, `How it works`, `The deal`, `Contact`).
- [x] **T06** Update `app/page.tsx` (Hero H1, `#products` 2×2 grid with `Live demo available` / `Coming soon` badges + note + Custom Industry Build Callout, `#how` Step 2 Custom Walkthrough Promise, `#deal` Cloud vs. Self-Hosted + Zero Lock-In Guarantee).
- [x] **T07** Update `lib/contact.ts` (optional `product?: string` in payload, HTML email, and subject).
- [x] **T08** Update `components/contact-form.tsx` (optional `Which system are you looking at?` `<select>`).
- [x] **T09** Update `lib/site-copy.test.ts` (all 4 demos, badges, walkthrough promise, hosting options, zero lock-in, custom build callout, forbidden jargon/pricing checks).
- [x] **T10** Update `lib/contact.test.ts` (unit tests for optional `product` field).
- [x] **T11** Update `docs/handoffs/CURRENT.md` with dated handoff entry.
- [x] **T12** Run full verification suite (`yorkstead:check`, `db:migrate:check`, `typecheck`, `lint`, `bun test`, `git diff --check` all pass; `bun run build` compiled 14/14 pages then exited 1 on pre-existing Next.js `SecurityFatalError` notice on `16.4.2`, resolved separately in PR #158).
- [ ] **T13** Responsive/theme sanity check at `390px` and `1280px`.
- [x] **T14** PR gate: pushed `feat/060-demo-funnel-ownership` and opened reviewable PR (separate from Next.js security upgrade PR #158).
