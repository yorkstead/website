# Feature Specification: "Bring us your problem" Workflow-Gap Section

**Spec:** `specs/061-bring-your-problem-section/`  
**Verified Base:** `origin/main` (`358f22016722bf0bf4d584f7819ff5cbda13f9a6`, PR #160)  
**Status:** Review  
**Owner Gate:** Approved by Brandon on 2026-12-10. Merge and deployment remain separately gated.

---

## 1. Problem & Goal

Right after the four live demo cards (`#products`), the homepage had only a small dashed banner (`"Don't see your industry here?"`) that only mentioned paper steps and messy spreadsheets. It did not explain **how** the four systems were researched from real workflow gaps—or that many shops already have software with a specific hole or gap that forces their crew back onto texts, spreadsheets, or clipboards.

**Outcome:** Replace the small dashed banner with a dedicated **"Bring us your problem"** section (`#custom`) placed right above `#contact` (after `#deal`), showing how the four apps were researched from real workflow gaps and inviting other businesses to bring their own workflow gaps to Yorkstead.

---

## 2. Guardrails & Non-Goals

- Plainspoken, zero-jargon buyer English matching the existing light/dark theme tokens (`app/globals.css`) and CSS-only `.reveal` motion.
- Preserve specs 055 & 058 commercial rules: **no dollar amounts**, **no `"lease"` or `"12 months"` wording**, **no technical/vendor jargon** (no Vercel, Docker, PostgreSQL, GitHub), and **no invented client names or testimonials**.
- Keep everything on the homepage (`/#custom` → `#contact` CTA).

---

## 3. Section Content (`#custom`, right above `#contact`)

- **Eyebrow:** `Bring us your problem`
- **Headline:** `None of these started as software ideas. They started as gaps in real workflows.`
- **Intro:** Explains that each system above came from talking with the people doing the work, finding what falls through the cracks—whether on paper/clipboards or in a hole their current software doesn't cover—and invites other shops with a paper step, spreadsheet, or gap in their existing system to bring it to Yorkstead.
- **3 Pillars:**
  1. `01` — **Research the real workflow**
  2. `02` — **Close the exact gap** (referencing Estate Closeout, TicketWrap, Yard Pass, and Rework Flow)
  3. `03` — **Do the same for your business**
- **CTA:** `Bring us your problem` → `#contact`.
