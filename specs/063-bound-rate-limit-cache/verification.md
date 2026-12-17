# Verification Record: Bound public form rate-limit cache (YS-SEC-001 / Spec 063)

- **Date:** 2026-12-17
- **Branch:** `fix/063-bound-rate-limit-cache` (from `origin/main` @ `b32c2c5da1c63ddaa78642a1ab2baa62aef8409b`)

## Before / After Performance Benchmark (Identical Conditions)
20,000 distinct client keys (`contact:198.51.100.${i}`) submitted within one 10-minute sliding window (`limit = 5`, `windowMs = 600_000`, `now = 1_700_000_000_000 + i`):

| Phase | Keys Processed | Blocked | Final Cache Size | Elapsed Time |
| --- | ---: | ---: | ---: | ---: |
| Before (`origin/main`) | 20,000 | 0 | 20,000 (unbounded) | 1757.19 ms |
| After (`fix/063-bound-rate-limit-cache`) | 20,000 | 15,000 | 5,000 (`MAX_KEYS`) | 11.31 ms |

## Exact-Head Verification Commands
- `bun run verify`:
  - `bun run yorkstead:check` — PASS (65 active spec directories)
  - `bun run db:migrate:check` — PASS (24 application migrations validated)
  - `bun run lint` (`eslint .`) — PASS (0 errors, 0 warnings)
  - `bun run typecheck` (`tsc --noEmit --incremental false`) — PASS (0 errors)
  - `bun test` — PASS (56 pass, 2 skipped in `scripts/migration-protocol.test.ts`, 0 fail, 46,490 expect() calls across 9 files; includes all 6 tests in `lib/rate-limit.test.ts`)
  - `bun run build` (`next build`) — PASS (15/15 static pages generated)
- `bun audit --audit-level=critical` — PASS (no critical vulnerabilities; 481 packages checked, 4 below `--audit-level=critical`)
- `git diff --check` — PASS (clean whitespace)
