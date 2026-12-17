# Tasks: Bound public form rate-limit cache (YS-SEC-001)

- [x] **T001:** Capture baseline ("before") performance measurement on `origin/main` (`b32c2c5da1c63ddaa78642a1ab2baa62aef8409b`) for 20,000 distinct keys within one 10-minute window.
- [x] **T002:** Implement hard `MAX_KEYS = 5000` cap, indexed min-heap expiry tracking, bounded cleanup (`CLEANUP_BUDGET = 16`), fail-closed capacity exhaustion, and documentation in `lib/rate-limit.ts`.
- [x] **T003:** Add regression tests in `lib/rate-limit.test.ts` covering 20k keys, active-record preservation, expiry reclamation, full-cache existing-client limiting, scopes/reset, and bounded cleanup work.
- [x] **T004:** Run after benchmark, `bun run verify`, `bun audit --audit-level=critical`, `git diff --check`, and record exact-head evidence in `specs/063-bound-rate-limit-cache/verification.md` and `docs/handoffs/CURRENT.md`.
