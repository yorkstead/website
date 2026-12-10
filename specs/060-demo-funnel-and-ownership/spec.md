# Feature Specification: Zero-Friction Demo Funnel & True Ownership Options

**Spec:** `specs/060-demo-funnel-and-ownership/`  
**Verified Base:** Live `origin/main` (`c94e3218d1a35ac8c44358438ab55ed9fa554b46`, PR #157)  
**Status:** Review  
**Owner Gate:** Implementation authorized by Brandon on 2026-12-10. Merge and deployment remain separately gated.

---

## 1. Problem & Goal

The `yorkstead.com` homepage (`origin/main` `c94e3218`, specs 055–059) establishes the lean one-page positioning (*"Pay once. Own it. No lifelong subscription."*), but leaves four conversion gaps:

1. **Incomplete demo funnel:** Estate Closeout is still walkthrough-only, Rework Flow sits in a "Coming soon" strip with no demo, Yard Pass still has placeholder copy (*"For yards and loading docks"* / hero *"Salvage yards."*), and visitors are not explicitly told that the demos require no login, no sales call, and can be reset anytime.
2. **Under-explained walkthrough value:** Step 2 of *"How it works"* describes a generic call rather than Yorkstead's real differentiator — spinning up a custom working copy branded with the buyer's company name, phone number, and shop terminology so they see their actual workflow before committing.
3. **Unclear ownership & hosting choices:** *"The deal"* mentions *"Hosting included to start, then a small flat fee"* without showing the two real hosting choices (Managed Cloud Hosting vs. Self-Hosted / Own Your Server) or making the Zero Lock-In Guarantee unmistakable.
4. **No path for other industries & broken nav anchor:** Visitors outside the four named industries have no clear CTA banner below the product grid, the contact form does not capture which system they are asking about, and the header `About` link (`/#about`) points to a missing anchor.

**Outcome:** A plainspoken, zero-jargon homepage that lets buyers try any of the four live demos immediately, promises a custom-branded walkthrough, transparently compares Managed Cloud vs. Self-Hosted ownership with a 3-point Zero Lock-In Guarantee, invites custom industry builds, and routes inquiries cleanly to Brandon via Resend.

---

## 2. Guardrails & Non-Goals

### Must Preserve
- **Tone & styling:** Plainspoken, zero-jargon buyer English matching the existing light/dark theme tokens (`app/globals.css`) and CSS-only motion (`.reveal`, `.marquee`, `.float-slow`, `prefers-reduced-motion`).
- **Pricing & commercial rules (specs 055 & 058):** **No dollar amounts** on the public site. **No `"lease"` or `"rent"` wording.** Keep *"Pay in full, or spread it over six months"* and *"Founding-partner spots are open. Ask what that means for your business."*
- **No technical/vendor jargon in public copy:** Do not mention Vercel, Docker, PostgreSQL, Git, React, Next.js, or infrastructure vendor names. Plain terms requested by the user (*"standard database"*, *"your own server or local network"*, *"turnkey package"*) are used where specified.
- **Privacy-first lead pipeline (`AGENTS.md`):** Resend-only email to Brandon (`sales@yorkstead.com`, phone `720-460-9281`), zero database writes, zero client-side database access, zero advertising identifiers, and no sensitive operational records in public intake forms. Detailed product questionnaires remain off-site on Brandon's Google Forms / Google Drive.
- **Single-page demo architecture:** Keep everything on the homepage (`/#products`); preserve existing `/demos` and `/demos/:slug*` → `/#products` permanent redirects in `next.config.ts`.

### Non-Goals
- Do **not** create a `/demos` route or restore retired pages (`/about`, `/work`, `/dashboard`, etc.).
- Do **not** embed the full Estate Closeout Google Form questionnaire on the homepage.
- Do **not** modify database migrations or add API routes.
- Do **not** invent customer names, testimonials, case-study metrics, or prices.

---

## 3. Exact Section-by-Section Specification

### 3.1 Header Navigation (`components/site-header.tsx`)
Replace `Products`, broken `About` (`/#about`), `Contact` with four working homepage section links:
- `Products` → `/#products`
- `How it works` → `/#how`
- `The deal` → `/#deal`
- `Contact` → `/#contact`

Preserve `BrandMark`, `ThemeToggle`, sticky backdrop blur, and mobile spacing.

### 3.2 Hero Section (`app/page.tsx`)
- Update H1 to:
  > **Estate sales. Trade jobs. Rental yards. Cross-docks. Real software, finally.**
- Keep sub-line (*"Pay once. Own it. No lifelong subscription."*) and existing CTAs (*"See a live demo"* → `#products`, *"or book a walkthrough"* → `#contact`).

### 3.3 Instant Live Demo CTAs & 4-Product Grid (`#products` in `app/page.tsx`, `lib/products.ts`)
- Keep eyebrow `The fix` and H2 `One system per industry. Built around the problem.`
- Add prominent zero-friction note directly below the H2:
  > **No login, no sales call—try it with sample data and hit Reset anytime.**
- Use a balanced 2×2 grid (`grid gap-5 md:grid-cols-2`), with **Estate Closeout** and **TicketWrap** badged **`Live demo available`** (pairing **`See a live demo`** + **`Book a walkthrough`**) and **Yard Pass** and **Rework Flow** badged **`Coming soon`** (**`Book a walkthrough`** only; live demo URLs deferred until reworked):

| # | Product | Badge | Audience | Plain-English Focus | Live Demo URL (`See a live demo`) | Walkthrough URL (`Book a walkthrough`) |
|---|---|---|---|---|---|---|
| 01 | **Estate Closeout** | `Live demo available` | For estate sale companies | Closing out a sale without a weekend of spreadsheets (sales, payments, commissions, expenses, reconciliation, family settlement packet). | `https://estate-closeout.yorkstead.com` | `https://cal.com/yorkstead/estate-sale-closeout-tool` |
| 02 | **TicketWrap** | `Live demo available` | For HVAC, plumbing, electrical and fencing contractors | Extra work done on site approved on the homeowner's phone with no login so it makes the final invoice. | `https://ticketwrap.yorkstead.com` | `https://cal.com/yorkstead/ticketwrap-demo` |
| 03 | **Yard Pass** | `Coming soon` | For equipment rental yards | **Rental equipment check-ins:** Track what went out, what came back, and its condition at check-in without clipboards or lost sheets. | *Coming soon (deferred)* | `https://cal.com/yorkstead/yardpass-demo` |
| 04 | **Rework Flow** | `Coming soon` | For cross-docking operations | **Cross-docking:** Unplanned dock work proved with before-and-after photos, materials used, and a sign-off so it actually gets billed. | *Coming soon (deferred)* | `https://cal.com/yorkstead/rework-flow-demo` |

### 3.4 Custom Industry Build Callout (Below Rework Flow in `#products`)
Directly below the 2×2 grid, render a concise CTA banner matching existing dashed/card styling:
- Eyebrow: `Other industries`
- Headline: `Don't see your industry here?`
- Body:
  > **Have a paper step or messy spreadsheet in a different industry? Tell us how your shop runs—we build focused, single-purpose operational systems you own outright in weeks, not months.**
- CTA: `Tell us how your shop runs` → `#contact`.

### 3.5 Custom Walkthrough Promise (`#how` — "How it works" in `app/page.tsx`, `lib/products.ts`)
Keep the 3-step horizontal timeline (`md:grid-cols-3`) and H2 *"Three steps. No call required for the first one."*:
1. **Try the live demo** — *No login, no sales call—try a working version with sample data and hit Reset anytime to see if it fits your shop.*
2. **Book a custom walkthrough** — *Tell us how your shop runs and we spin up a copy branded with **your company name, phone number, and shop terminology** (like Work Orders vs. Tickets, or Change Orders vs. Add-ons) so you see your actual workflow in action.*
3. **Make it yours** — *Once you've seen it work for your business, we finish the setup and hand over your own copy—hosted by us or delivered to run on your own server.*

### 3.6 "Cloud or Self-Hosted" Ownership Breakdown & Zero Lock-In Guarantee (`#deal` — "The deal — Pay once. Own it.")
Keep eyebrow `The deal`, H2 `Pay once. Own it.`, one-time license lead line (*"One license for the system, yours to keep. Pay in full, or spread it over six months."*), and the existing founding-partner pill.

Add two clean, plainspoken blocks using existing card styling:
1. **2-column non-technical hosting comparison (`md:grid-cols-2`):**
   - **Managed Cloud Hosting:** *Hosting is included to start, then we host, monitor, and back up your copy for a small flat monthly fee—zero IT headaches.*
   - **Self-Hosted / Own Your Server:** *Want it on your own server or local network—even a machine you run yourself? We deliver a turnkey package you run and control completely.*
2. **3-point "Zero Lock-In Guarantee" (`md:grid-cols-3`):**
   - **1. Your brand & shop terms** — Set up with your company name, phone number, and the everyday language your crew actually uses.
   - **2. Full standard database ownership** — Your records stay in a standard database you own and can export anytime—no proprietary traps.
   - **3. Switch hosting anytime** — Move between Managed Cloud Hosting and Self-Hosted whenever you want, with zero penalties.

### 3.7 Lean Contact Form (`components/contact-form.tsx`, `lib/contact.ts`)
- Keep the 4 existing fields (`Name`, `Email`, optional `Company`, required `Message`), hidden `website` honeypot, and Resend delivery.
- Add optional `Which system are you looking at?` `<select id="product" name="product">` (`Estate Closeout`, `TicketWrap`, `Yard Pass`, `Rework Flow`, `Custom build (different industry)`, `Not sure yet`).
- Update `ContactPayload` with optional `product?: string`, cap/escape it in `lib/contact.ts`, render it in `contactEmailHTML` when provided, and preserve `/nonprofit` backwards compatibility.

---

## 4. Acceptance Criteria & Verification Gates

- [ ] Local feature branch created cleanly from fetched live `origin/main` (`c94e3218d1a35ac8c44358438ab55ed9fa554b46`).
- [x] All 4 products appear in a 2×2 grid: **Estate Closeout** and **TicketWrap** badged `Live demo available` with `*.yorkstead.com` live demo URLs + `cal.com` walkthrough URLs; **Yard Pass** and **Rework Flow** badged `Coming soon` with `cal.com` walkthrough URLs only (live demo links deferred until reworked); plus *"No login, no sales call—try it with sample data and hit Reset anytime."* note.
- [ ] Yard Pass describes **rental equipment check-ins**; Rework Flow describes **cross-docking**; Hero H1 reads `"Estate sales. Trade jobs. Rental yards. Cross-docks. Real software, finally."`
- [ ] Custom Industry Build Callout appears below the product grid and links to `#contact`.
- [ ] "How it works" Step 2 highlights a walkthrough copy branded with the buyer's company name, phone number, and shop terminology (e.g., Work Orders vs. Tickets, Change Orders vs. Add-ons).
- [ ] "The deal" shows the Managed Cloud Hosting vs. Self-Hosted / Own Your Server comparison and the 3-point Zero Lock-In Guarantee, with zero dollar prices and zero lease/rent wording.
- [ ] Header links (`Products`, `How it works`, `The deal`, `Contact`) resolve to real anchors on `/`.
- [ ] Contact form remains Resend-only with optional `product` dropdown; `/demos` redirect stays intact.
- [ ] `bun run yorkstead:check`, `bun run db:migrate:check`, `bun run typecheck`, `bun run lint`, `bun test`, and `bun run build` verified before opening a PR.
- [ ] Readable and unclipped at `390px` and `1280px` in both light and dark modes, with no horizontal overflow.
