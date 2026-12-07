# Plan: 058 Home page flow rework
- `lib/products.ts`: add a `problem` line per product, make Rework Flow `coming-soon` with no links, reduce `steps` to three, add `pain` and `ticker` lists.
- `app/page.tsx`: rebuild the sections in the order in the spec; server component, no new dependencies.
- `app/globals.css`: `.reveal` (scroll-driven, behind `@supports`), `.marquee`, `.float-card` keyframes; the existing reduced-motion block already neutralizes them.
- `lib/site-copy.test.ts`: update the product-shape assertions to the new design.
- Docs: `specs/INDEX.md`, `docs/handoffs/CURRENT.md`.
