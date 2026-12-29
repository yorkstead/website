# Implementation Plan: Cookieless visitor counts

- `lib/visitor-counts.ts`, `lib/visitor-counts.test.ts`: settings, host check, contact-field check.
- `instrumentation-client.ts`: start PostHog, listen for the first contact-field focus.
- `components/contact-form.tsx`: `data-count-start` marker.
- `lib/security-headers.ts`: add the configured origin to `connect-src`.
- `app/privacy/page.tsx`: update the Tracking section.
- `.env.example`, `package.json`, `bun.lock`: two optional variables and `posthog-js`.

**Release (owner-gated):** turn on cookieless tracking in PostHog, or it discards every event. Set both variables in Vercel for Production only, then deploy.

**Rollback:** clear either variable and redeploy, or revert the PR and restore the earlier privacy text.
