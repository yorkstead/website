# Feature: Hero quote update

**Spec:** `specs/057-hero-quote/` · **Status:** Review
**Owner gate:** Brandon chose this wording on 2026-12-07 and merges.

## Problem and outcome
The home-page hero paragraph should state the value and the licensed-product model (buy outright or 12-month lease to own).

## Scope
- Replace the hero paragraph in `app/page.tsx` with: "Software built around your workflow, not the other way around. Faster, more accurate, higher quality, and yours to keep: buy it outright, or lease to own over 12 months with every payment going toward the balance."
- Layout and styling unchanged. Nothing else on the site changes.

## Acceptance
- Text renders on phone and desktop; `bun run verify` passes.
