# Technical Plan: "Bring us your problem" Section

**Spec:** [`specs/061-bring-your-problem-section/spec.md`](./spec.md)

- **Data (`lib/products.ts`):** Replace `customBuildCallout` with `bringYourProblem` containing eyebrow, title, lead, secondaryLead, 3-item `pillars`, and CTA link (`#contact`).
- **UI (`app/page.tsx`):** Remove the small dashed banner from `#products` and add `<section id="custom">` right above `#contact` (between `#deal` and `#contact`) using existing container, typography, `.reveal`, and `primaryButton` styles.
- **Tests (`lib/site-copy.test.ts`):** Update assertions to verify `bringYourProblem` copy, 3 pillars, `#contact` CTA, and existing pricing/lease/jargon guardrails.
- **Verification:** `bun run verify && git diff --check`.
