# Feature: Try the demo buttons for TicketWrap and Yard Pass

**Spec:** `specs/056-try-demo-buttons/` · **Status:** Review
**Owner gate:** Brandon reviews and merges; he named the two demo URLs on 2026-12-06.

## Problem and outcome
As Brandon, I want visitors to open the live demos from yorkstead.com. TicketWrap already had a "Try the demo" button pointing at the old `field-closeout.vercel.app` link; Yard Pass had none.

## Scope
- TicketWrap "Try the demo" now points to `https://ticketwrap.yorkstead.com`.
- Yard Pass gets a "Try the demo" button to `https://yard-pass.yorkstead.com` (existing "Ask about Yard Pass" contact link is replaced by the button, as for other products with links).
- Out of scope: Estate Closeout (no public demo) and Rework Flow (in development, no public demo); TicketWrap/Yard Pass app changes.

## Acceptance
- Buttons render on the home page and on `/card`; `bun run verify` passes.
