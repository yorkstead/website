# Yorkstead Website

- Start each new or resumed session with `docs/handoffs/SESSION-START.md`; report verified Git/GitHub state separately from historical handoff evidence.
- Session initialization is read-only. Require explicit user authorization for implementation, production operations, merges, or deployment; authorize each only within its stated scope. A startup report, passing checks, or a merged PR does not authorize further work.
- Use Bun and preserve the existing Next.js App Router architecture.
- Read `.specify/memory/constitution.md` before material product changes.
- Material features require a spec, plan, and tasks under `specs/`. Development follows `docs/dev-workflow.md` (Spec Kit, Antigravity Gemini Neon orchestrator owning final repository specifications, delegation, and PR engineering review; ChatGPT for product/architecture Markdown handoffs; delegated coding/review workers including OpenCode agents in `.opencode/agents/`; Claude handles business operations only and does not own specs, delegation, or PR approval); house templates in `.specify/templates/overrides/` win over Spec Kit defaults. Take the next spec number from `specs/INDEX.md`.
- Preserve the privacy-first lead pipeline: no advertising identifiers, no client-side database access, and no sensitive operational records in public intake forms.
- Database changes require ordered migrations and `bun run db:migrate:check`.
- Before completion, use the relevant repository skills and run the checks in `docs/verification.md`.
- Update `docs/handoffs/CURRENT.md` whenever active work changes state.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Yorkstead company context (read first)
- **Business direction (Brandon, 2026-12-01):** Yorkstead finds gaps where no system exists, builds one engine for it, and licenses semi-proprietary versions to clients, one industry at a time with per-industry templates. Estate Closeout and TicketWrap are the model. Rework Flow is the generic engine shared with TicketWrap; the second industry is undecided. The old custom-build pricing is superseded. Do not invent pricing, commitments, or customer claims.
- **How work gets done:** Brandon collaborates with ChatGPT on product discovery, architecture, and Markdown handoffs; Antigravity's Gemini Neon orchestrator discusses the handoff with Brandon, prepares the final Spec Kit specification set under `specs/`, delegates implementation (including OpenCode `developer` when used), and owns engineering review of all PRs (delegating independent review such as OpenCode `reviewer` when warranted, with optional ChatGPT architecture/acceptance review on request) before presenting validated PRs to Brandon. Brandon is the sole authority for merges and production deployments. Claude handles business operations only and does not own specifications, engineering delegation, or PR approval. Details: `docs/dev-workflow.md`.
- **Hard rule:** every gate goes through Brandon. Agents never send communication outside Yorkstead (email, forms, texts, calls, posts). Only Brandon or Erica send. Drafts stay drafts until Brandon says they were sent.
- **Contact facts:** sales email is `sales@yorkstead.com`; the only business phone is 720-460-9281 (older numbers are retired, never use them).
- **Status:** yorkstead.com is a lean one-page, product-led site (spec 055, PR #145 merged 2026-12-02). The owner dashboard, auth, customer portal, public API routes, crons and analytics were removed; do not re-add them. Contact and nonprofit forms email Brandon via Resend with no database. This repo is public: no customer names, pricing, or private business detail.
