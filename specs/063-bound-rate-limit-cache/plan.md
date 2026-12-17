# Implementation Plan: Bound public form rate-limit cache (YS-SEC-001)

## Architecture & Data Structure
Replace the unbounded `Map<string, number[]>` + full-map scan in `lib/rate-limit.ts` with:
- `hits: Map<string, RateLimitEntry>` for $O(1)$ key lookup.
- `expiryHeap: RateLimitEntry[]`, an indexed binary min-heap ordered by `expiresAt` ascending, where every entry stores its `heapIndex` for $O(\log K)$ in-place updates on hit.
- Bounded expiry reclamation: `reclaimExpired(now, CLEANUP_BUDGET)` pops at most `CLEANUP_BUDGET = 16` expired roots from the min-heap per request, eliminating $O(N)$ full-map scans.
- Hard capacity enforcement: before inserting a new untracked key, if `hits.size >= MAX_KEYS` (after bounded reclamation, meaning the earliest-expiring root is still active), reject the new key (`return true`) without inserting it or evicting any active record. Cache size never exceeds `MAX_KEYS = 5000`, even temporarily.

## Files to Modify / Create
- `lib/rate-limit.ts` — bounded indexed min-heap rate limiter + per-instance & capacity-exhaustion documentation + `getRateLimitCacheSize()` / `getRateLimitStats()` inspection helpers.
- `lib/rate-limit.test.ts` — comprehensive regression tests covering all YS-SEC-001 requirements.
- `specs/063-bound-rate-limit-cache/{spec.md,plan.md,tasks.md,verification.md}` — Spec Kit documentation and verification evidence.
- `specs/INDEX.md` — register spec `063` and advance next free number to `064`.
- `docs/handoffs/CURRENT.md` — record YS-SEC-001 / Spec 063 completion and exact-head evidence.

## Verification & Rollback
- **Local checks:** `bun run verify`, `bun audit --audit-level=critical`, `git diff --check`, and identical before/after `bun -e` benchmark for 20,000 keys.
- **CI:** Confirm exact-head GitHub Actions `CI` workflow passes on the PR.
- **Rollback:** Revert the single scoped PR commit (`git revert <merge-sha>`) if merged.
