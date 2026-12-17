# Yorkstead Systems

Public marketing and product website for [Yorkstead Systems](https://www.yorkstead.com), built with Next.js App Router, TypeScript, Tailwind CSS v4, and Bun.

## Overview

The website is strictly the public face of Yorkstead Systems:
- **Products (primary):** Estate Closeout, TicketWrap, Yard Pass, and Rework Flow (typed catalog in `lib/products.ts`).
- **Custom Systems (secondary):** Problem-led discovery and focused custom software when off-the-shelf products do not fit.
- **Ownership:** Perpetual product licensing and customer-owned data, contrasted with client-owned custom code and reusable Yorkstead building blocks.
- **Contact:** Server-action forms (`/`, `/nonprofit`) that deliver email directly to Brandon via Resend with honeypot, validation, and per-IP rate limiting. The website runtime uses **no database**, **no authentication**, and **no advertising trackers**.

## Local development

```bash
git clone git@github.com:yorkstead/website.git
cd website
bun install
bun dev
```

Open `http://localhost:3000`. The site builds and runs cleanly without any database credentials.

## Environment variables

Copy `.env.example` to `.env.local` if you need email delivery or search verification locally:

- `RESEND_API_KEY` — Resend API key for contact and nonprofit form delivery
- `CONTACT_NOTIFICATION_EMAIL` — Destination email for form submissions (falls back to `OWNER_EMAIL`)
- `OWNER_EMAIL` — Fallback notification recipient
- `CONTACT_FROM_EMAIL` — Verified sender identity (e.g. `Brandon York | Yorkstead Systems <sales@yorkstead.com>`)
- `GOOGLE_SITE_VERIFICATION` — Optional Search Console verification token

## Routes

- `/` — Six-section homepage (`Introduction`, `Products`, `Custom Systems`, `Ownership`, `About`, `Contact`)
- `/privacy` — Privacy policy
- `/card`, `/c`, `/connect` — Printed business-card landing and QR redirect (`noindex`)
- `/card/vcard`, `/connect/vcard`, `/brandon-york.vcf` — Dynamic vCard (`text/vcard`) download and compatibility redirect
- `/nonprofit` — Unlisted Our-Town Pantry planning form (`noindex, nofollow`)
- `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/.well-known/security.txt`, `/sw.js` (retired-PWA cleanup worker)
- Retired public URLs (`/about`, `/brandon-york`, `/solutions`, `/how-we-build`, etc.) redirect permanently in `next.config.ts` to matching homepage sections.

## Verification & historical migrations

Run the full repository verification suite:

```bash
bun run verify
```

`bun run verify` executes `yorkstead:check`, `db:migrate:check`, `lint`, `typecheck`, `bun test`, and `bun run build`.

Historical SQL migrations in `migrations/` (`0001`–`0024`) and `scripts/migrate.ts` are preserved as historical artifacts and validated by `bun run db:migrate:check` (with `@neondatabase/serverless` and `pg` kept in `devDependencies` only). The public website runtime does not connect to a database.

## Structure

```text
app/                 App Router pages, server actions, route handlers, and theme
components/          Header, footer, contact form, brand mark, and UI primitives
lib/                 Brand config, product catalog, contact/nonprofit logic, security headers
public/              Static brand icons, logos, email logo, security.txt, and sw.js
scripts/             Verification, card SVG export, and historical migration tooling
specs/               Spec Kit specifications, plans, tasks, and verification records
```
