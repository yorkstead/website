# Technical Plan: Zero-Friction Demo Funnel & True Ownership Options

**Spec:** [`specs/060-demo-funnel-and-ownership/spec.md`](./spec.md)

## Architecture & Scope

- **Static App Router Homepage (`app/page.tsx`):** Preserve static SSR rendering, existing CSS tokens (`app/globals.css`), and CSS-only motion (`.reveal`, `.marquee`, `.float-slow`, `.float-slow-b`). No client state or new routes are added to the homepage.
- **Data-Driven Copy (`lib/products.ts`):** Keep product metadata, demo funnel note, custom industry callout, 3-step walkthrough funnel, Cloud vs. Self-Hosted hosting comparison, and 3-point Zero Lock-In Guarantee centralized in `lib/products.ts` so copy and tests stay synchronized.
- **Header Navigation (`components/site-header.tsx`):** Replace the broken `/#about` anchor with working section links (`Products`, `How it works`, `The deal`, `Contact`) that fit cleanly on `390px` mobile viewports without horizontal overflow.
- **Resend-Only Lead Capture (`lib/contact.ts`, `components/contact-form.tsx`):** Add an optional `product?: string` field to `ContactPayload` (trimmed, capped at 80 chars, HTML-escaped in `contactEmailHTML`, and appended to the Resend email subject when present). Keep `app/actions/nonprofit.ts` and all existing callers 100% backwards-compatible. Zero database writes or client-side DB access.
- **Routing (`next.config.ts`):** Untouched; `/demos` and `/demos/:slug*` continue to permanently redirect to `/#products`.

## Verification Plan

Run the full verification suite from `docs/verification.md`:
1. `bun run yorkstead:check`
2. `bun run db:migrate:check`
3. `bun run typecheck`
4. `bun run lint`
5. `bun test`
6. `bun run build`
7. `git diff --check`
