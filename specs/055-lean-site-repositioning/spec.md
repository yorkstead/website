# Feature: Lean site and product-led repositioning

**Spec:** `specs/055-lean-site-repositioning/` · **Status:** Review
**Owner gate:** Brandon approves the page list and copy (proposed in the project thread, 2026-12-02) and separately approves merge and deploy.

## Problem and outcome
As Brandon, I want yorkstead.com to say what Yorkstead does now (find an industry's unserved step, build the system, license it industry by industry) and to be as small as possible, so that the site matches the business and there is nothing left to maintain that I don't use.

## Scope
### In scope
- One-page home: hero, how it works, products (Estate Closeout, TicketWrap, Rework Flow in development), short about, contact.
- Keep `/privacy` (rewritten for email-only contact), `/card`, `/c`, `/card/vcard`, `/connect` and `/connect/vcard` (printed business cards), and the unlisted `/nonprofit` form.
- Remove the owner dashboard and everything only it used: login, account recovery, customer portal and enrollment, every `/api` route, Vercel crons (morning briefing, reminders, retention), push, first-party analytics, the PWA manifest and service worker.
- Remove the old public pages: about, brandon-york, solutions, platform, work and case studies, packages/pricing, how-we-build, workflow-audit, workflow, services, labs, case-management, demos/walkthroughs. Permanent redirects send their old URLs to the matching home section.
- Contact and nonprofit forms email Brandon through Resend; the website no longer reads or writes a database.

### Out of scope (non-goals)
- Any change to the production database. Its tables and data stay as they are; archiving or deleting it is a separate owner decision.
- Deleting migrations or the migration runner (kept as history and for `db:migrate:check`).
- Vercel environment-variable cleanup, Next.js upgrade, new domain for TicketWrap, a public Rework Flow demo.

## Acceptance criteria
- AC1 — The home page states the gap-to-licensed-product model and shows Estate Closeout and TicketWrap as products and Rework Flow as in development, with no prices.
- AC2 — No public page names Denver Express, 240 Union, 240.yorkstead.com, Ellwood or Union OS, and none uses the old "software you buy once" or $7,500 custom-build pitch.
- AC3 — The only phone shown is 720-460-9281; the shown email is sales@yorkstead.com.
- AC4 — `/dashboard`, `/login` and `/api/*` return 404. Old public URLs redirect to `/`.
- AC5 — A valid contact submission sends one email to `CONTACT_NOTIFICATION_EMAIL` (fallback `OWNER_EMAIL`) with reply-to set to the sender; with email not configured the visitor sees the phone and email instead of a silent success.
- AC6 — `/c` still redirects to `/card` and the vCard still downloads.

## Constraints and compatibility
- Existing behavior to preserve: printed QR and vCard links; `/nonprofit` form fields.
- Data and security: no client-side database access (there is no database access at all now); no advertising identifiers; honeypot kept on both forms; submitted text is HTML-escaped in the email.
- Owner-gated effects: customer-visible copy change and removal of the dashboard. Merge and deploy need Brandon's approval.
- Rollback: revert the merge commit; nothing outside the repo changes.

## Decision register
| ID | Decision | Status | Source |
|---|---|---|---|
| D1 | Remove the dashboard and make the site as lean as possible | Decided | Brandon, project thread 2026-12-02 |
| D2 | Contact form emails only, no database | Proposed | Claude recommendation, 2026-12-02 |
| D3 | Show sales@yorkstead.com (hello@ is not a known inbox) | Proposed | Owner note 2026-12-01 lists brandon@, erica@, sales@ |
| D4 | Keep `/nonprofit` unlisted | Open | Asked in project thread 2026-12-02 |

## Open questions
- Keep `/nonprofit`? (D4)
- Once merged: remove unused Vercel env vars (database, auth, cron, push secrets) and decide whether to archive the website's Neon database.
