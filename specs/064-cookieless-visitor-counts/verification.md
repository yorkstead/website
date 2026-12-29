# Verification Record: Cookieless visitor counts (Spec 064)

- **Date:** 2026-12-28
- **Branch:** `feat/064-cookieless-visitor-counts` from `origin/main` @ `61a177bea17548b54d438412f9b9f56fc496b836`

## Checks
- `bun run verify`: PASS (66 spec directories; 61 tests pass, 2 skipped, 0 fail; 15/15 static pages). Run with neither PostHog variable set. The sandbox cannot reach Google Fonts, so local builds used stubbed font CSS; CI builds with the real fonts.
- `bun audit --audit-level=critical`: PASS.

## Browser check
Production build with a made-up token, in Chromium. Requests to PostHog were intercepted, so nothing was sent.
- Loading `/`, using the contact form and opening `/privacy` sent exactly `$pageview /`, `contact_form_started`, `$pageview /privacy`.
- Text typed in the form and a test `gclid` value were absent from every event.
- No cookies, `localStorage` or `sessionStorage` entries. No blocked requests or page errors.

## Not verified
- PostHog receiving events: needs the project setting, the Vercel variables and a deploy.
