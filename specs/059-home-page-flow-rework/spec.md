# Feature: Home page flow rework

**Spec:** `specs/059-home-page-flow-rework/` · **Status:** Review
**Owner gate:** Brandon asked for the whole home page to be reworked (2026-12-07): "not catchy or in your face enough. I'm missing a flow." Brandon merges.

## Problem and outcome
The one-page site lists what Yorkstead does but has no story. A visitor should hit a hook, recognize their own pain, see the product that fixes it, understand the three steps, see how buying works, and reach one clear next step. Supersedes the hero-only paragraph change in PR #154; touches the same files as the "12 month lease" wording fix, so the buying copy here avoids any lease or payment-plan wording.

## Flow (top to bottom)
1. **Hook.** H1 (Brandon's pick, 2026-12-07) "Estate sales. Trade jobs. Salvage yards. Real software, finally." Sub-line "Pay once. Own it. No lifelong subscription." One primary button, **See a live demo** (to `#products`), and a quiet text link, Book a walkthrough.
2. **Ticker strip.** A slow marquee of the places work hides today (paper tickets, group texts, sticky notes, spreadsheets, somebody's memory).
3. **Pain.** Three short lines in the buyer's words, on a dark band for contrast.
4. **Products.** Estate Closeout, TicketWrap and Yard Pass, each leading with the problem it solves. Rework Flow is a small "Coming soon" card with no demo link.
5. **How it works.** Three steps: Try the demo, Book a walkthrough, Make it yours.
6. **The deal.** Pay once, you own it, hosting included to start then a small flat fee, optional six-month payment, founding-partner spots open. Wording follows spec 058-license-wording-fix. No dollar amounts (spec 055), no lease wording.
7. **One call to action.** Book a walkthrough, phone 720-460-9281, sales@yorkstead.com, and the existing contact form (emails Brandon, no database).

## Rules
- Light theme using the existing tokens; the theme toggle stays and dark mode must still read.
- Motion is CSS only (scroll-driven reveal, marquee, one floating hero visual) and respects `prefers-reduced-motion`.
- No invented clients, testimonials, statistics or prices. Demo links only where verified live: TicketWrap and Yard Pass demos (checked 2026-12-07); Estate Closeout is walkthrough-only.
- Contact facts: 720-460-9281 and sales@yorkstead.com only.

## Acceptance
- Sections appear in the order above, copy matches `lib/products.ts` and `app/page.tsx`.
- Readable and not clipped at 390px and 1280px widths; no horizontal scroll.
- `bun run verify` passes except the known pre-existing Next.js security-notice build exit.
