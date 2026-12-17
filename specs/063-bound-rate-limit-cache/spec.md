# Security Specification: Bound public form rate-limit cache (YS-SEC-001)

- **Spec ID:** 063-bound-rate-limit-cache
- **Ticket:** YS-SEC-001
- **Date:** 2026-12-17
- **Status:** Review
- **Owner:** Brandon York
- **Engineering Orchestrator:** Antigravity (Gemini Neon)

## 1. Problem Statement
In `lib/rate-limit.ts`, `MAX_KEYS = 5000` is declared, but `rateLimited()` inserts new keys into the `Map` before checking capacity and only scans for expired entries after `hits.size > MAX_KEYS`. Once more than 5,000 active keys exist within a 10-minute window, every new submission:
1. Grows the in-memory `Map` past `MAX_KEYS` without bound, and
2. Performs a synchronous $O(N)$ full-map scan on every request without removing any active entries.

## 2. Requirements
- Enforce a hard maximum of `5,000` cached keys (`MAX_KEYS = 5000`).
- Never exceed `5,000` entries, even temporarily.
- Eliminate repeated full-map scans from the request path.
- Use efficient expiry tracking and bounded per-request cleanup.
- Preserve active rate-limit records when capacity is exhausted (never evict active records to make room for new keys).
- Reject new untracked keys (fail closed, returning `true`) when no expired capacity is available.
- Preserve the existing five-request-per-ten-minute (`limit = 5`, `windowMs = 10 * 60_000`) sliding window.
- Preserve separate `contact` and `nonprofit` scopes via `clientKey(headers, scope)`.
- Preserve existing public form behavior (`app/actions/contact.ts`, `app/actions/nonprofit.ts`) outside capacity exhaustion.
- Introduce no new dependencies, databases, or infrastructure.
- Document per-instance serverless limitations and capacity-exhaustion behavior in `lib/rate-limit.ts`.

## 3. Non-Goals
- Distributed / cross-instance rate limiting (Redis, Postgres, or Vercel KV).
- Vercel Firewall configuration or infrastructure changes.
- Public form UI or copy changes.

## 4. Acceptance Criteria
- [ ] Cache size never exceeds `5,000` entries across 20,000 distinct client keys in one window.
- [ ] Active rate-limit records cannot be displaced to bypass limits, and existing clients remain accurately rate-limited when full.
- [ ] Expired entries are reclaimed and per-request cleanup work is strictly bounded.
- [ ] `contact` and `nonprofit` scopes and `resetRateLimits()` work as expected.
- [ ] Before/after performance benchmarks are recorded under identical conditions.
- [ ] `bun run verify`, `bun audit --audit-level=critical`, `git diff --check`, and exact-head GitHub CI pass.
