# Plan: Lean site and product-led repositioning

1. Delete the dashboard, auth, customer portal, API routes, crons, analytics, PWA and retired public pages (`app/*`, `proxy.ts`, `auth.ts`, `instrumentation.ts`, `public/sw.js`).
2. Rewrite `lib/brand.ts`; add `lib/products.ts` (product copy) and `lib/contact.ts` (validation and Resend email).
3. Rewrite home, header, footer, contact form and action, privacy, 404, layout, sitemap, robots; update card page and OG image copy; make `/nonprofit` email-only.
4. Redirect retired URLs in `next.config.ts`; drop crons from `vercel.json`.
5. Remove files no longer reachable from `app/` (import-graph sweep), their tests, Playwright suites, recovery-rehearsal scripts, case-study media, and unused dependencies.
6. Add tests for contact handling and public copy rules; run `bun run verify` steps.
