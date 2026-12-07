# Feature: Replace "lease to own over 12 months" wording

**Spec:** `specs/058-license-wording-fix/` · **Status:** Review
**Owner gate:** Brandon asked for this fix on 2026-12-07; he merges.

## Problem and outcome
Step 4 of "How it works" (`steps` in `lib/products.ts`, from spec 057) says "lease it to own over 12 months". That is the retired model. The current model is a one-time perpetual license, a founding-partner price, optional payment over six months, hosting included to start, then a flat hosting fee. Spec 055 keeps dollar prices off the site, so the copy uses words only.

## Final copy (step 4, "Make it yours")
Buy it once and it's yours to keep. Founding partners get a founding price. Pay in full, or spread it over six months. Hosting is included to start, then a small flat fee.

## Scope
- Change that one string; also update the quoted copy in spec 057 so it does not go stale.
- No dollar amounts, no "lease" or "rent" wording. Search of app, components, lib found no other occurrence.

## Acceptance
- Copy matches above; no "lease" or "12 months" remains in site source.
- `bun run verify` passes.
