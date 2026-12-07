# Feature: "How it works" becomes a customer timeline

**Spec:** `specs/057-how-it-works-timeline/` · **Status:** Review
**Owner gate:** Brandon picked option 3 (timeline) on 2026-12-07 and approves the copy before any code.

## Problem and outcome
The current section (`steps` in `lib/products.ts`, rendered in `app/page.tsx`) describes how Yorkstead works (find the gap, build, license). A visitor needs to know what happens when they reach out and how they can own the tool. Outcome: a four-step timeline in Brandon's voice, with both calls to action and the buying model stated.

## Final copy
Eyebrow: How it works
Heading: What happens when you reach out.

1. **Try the demo.** Click through a working version yourself, with sample data. No call needed.
2. **Book a walkthrough.** A short call. I show it using your terms and your steps, and you tell me what's off.
3. **Set up your copy.** Your name and your rules. Your data stays yours.
4. **Make it yours.** Buy it once and it's yours to keep. Founding partners get a founding price. Pay in full, or spread it over six months. Hosting is included to start, then a small flat fee.

Line under the steps: 25+ years in software, fine dining and production. I build these for the gaps I kept running into.

Buttons: **Try a demo** (links to `#products`) and **Book a walkthrough** (links to `#contact`).

## Scope
- Replace `steps` content and the section markup/heading; add the two buttons and the closing line.
- No days or timings are promised. No prices. No "rent" or per-seat wording.
- Out of scope: product cards, pricing pages, demo apps.

## Acceptance
- Copy matches above exactly; both buttons work and the section is readable on mobile.
- `bun run verify` and the checks in `docs/verification.md` pass.
