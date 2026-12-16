# Yorkstead spec-driven dev workflow

Shared across all Yorkstead repos. System: [GitHub Spec Kit](https://github.com/github/spec-kit) v1.4.4 with the OpenCode integration, using Yorkstead's own templates in `.specify/templates/overrides/`. Roles: **Brandon** is the owner and holds every scope, merge, and production deployment gate; **ChatGPT** handles product discovery, architecture, and Markdown handoffs (plus architecture/acceptance review on request); **Antigravity (Gemini Neon orchestrator)** discusses the handoff, owns the final repository specification set, delegates implementation, and owns PR engineering review; delegated coding/review workers (including **OpenCode** `developer` and `reviewer` agents, Claude Code, or Codex when invoked) execute tasks without owning specs or PR approval; **Claude** handles business operations only.

## The loop

| # | Step | Who | Output | Gate |
|---|---|---|---|---|
| 1 | Intake & handoff | Brandon + ChatGPT → Antigravity orchestrator | Structured Markdown handoff; row in `specs/INDEX.md` with the next free number | |
| 2 | Specify | Antigravity orchestrator | `specs/NNN-slug/spec.md` | |
| 3 | Clarify | Antigravity orchestrator asks, Brandon answers | Answers folded into the spec | **Brandon approves the spec** |
| 4 | Plan | Antigravity orchestrator | `plan.md` with the file list implementers may touch | |
| 5 | Tasks | Antigravity orchestrator | `tasks.md`, each task sized to one session with a verify step | |
| 6 | Implement | Antigravity orchestrator / delegated worker (e.g. OpenCode `developer`) | Commits, ticked tasks, `verification.md`, `CURRENT.md` entry, draft PR | |
| 7 | Review | Antigravity orchestrator (delegating independent review, e.g. OpenCode `reviewer` on a different model, when warranted; ChatGPT architecture/acceptance review on request) | APPROVE / REQUEST CHANGES | |
| 8 | Merge | Brandon | Merged PR | **Brandon merges** |
| 9 | Release and close | Brandon deploys/migrates; Antigravity orchestrator updates INDEX and CURRENT | Spec marked Done | **Brandon approves production** |

Rules: one implementer per task at a time; scope changes go into the spec first; no claimed check without real output; agents never contact customers.

## Numbering
Take the next number after the highest in `specs/` (Spec Kit's `create-new-feature.sh` does this). Never reuse a number. Older duplicates are listed in `specs/INDEX.md` and keep their folder names.

## Handoff packet (Antigravity orchestrator → delegated worker / OpenCode)

```markdown
# Handoff: <repo> spec NNN-slug, tasks T001 to T004
Repo and branch: yorkstead/<repo> @ <branch> (from <base> @ <sha>)
Agent: developer (reviewer runs after the PR opens)
Read first: AGENTS.md, docs/handoffs/CURRENT.md, specs/NNN-slug/spec.md, plan.md, tasks.md
Do: T001 to T004 only, in order. Tick each box in tasks.md when done.
Don't: touch files outside plan.md, change scope, add dependencies, run migrations
  against any non-local database, merge, or deploy.
Verify: bun run verify, plus each task's verify command
Record: specs/NNN-slug/verification.md and a dated entry at the top of docs/handoffs/CURRENT.md
Finish: push, open a draft PR from the template, then stop.
Stop and report if: the spec is ambiguous, the same check fails twice,
  a secret or new service is needed, or a task needs files the plan doesn't list.
```

## Running OpenCode on the ThinkPad
One git worktree and one tmux window per spec, from `~/projects/<repo>`:

```bash
git worktree add ../<repo>-NNN -b <branch> origin/<base>
cd ../<repo>-NNN && bun install
opencode                          # Ctrl+X then A (or /agents): pick developer, paste the packet
opencode                          # after the PR opens, new session: pick reviewer
```

OpenCode is the v2 CLI: agents are chosen inside the TUI (Ctrl+X then A, `/agents`, or Shift+Tab to cycle), not with a flag. To check setup in a repo, open `opencode` and run `/agents` (both `developer` and `reviewer` should be listed) and `/models` (the two Go ids below should be listed).

### Models (Brandon, 2026-12-01)
| Agent | Default (OpenCode Go) | Fallback when Go usage runs out (OpenRouter) |
|---|---|---|
| `developer` | `opencode-go/minimax-m3.1-flash` (MiniMax M3.1 Flash) | `openrouter/minimax/minimax-m3.1-flash` |
| `reviewer` | `opencode-go/kimi-k3.1-pro` (Kimi K3.1 Pro) | `openrouter/~moonshotai/kimi-pro-latest` (alias, points to Kimi K3.1 Pro as of 2026-12-01) |

The default is the `model:` line in each agent file. Nothing falls back automatically: when Go runs out, pick the agent, then switch the session to the OpenRouter id with Ctrl+X then M (or `/models`). OpenRouter must be connected once with `/connect` (or `OPENROUTER_API_KEY`). Developer and reviewer stay on different models. Record the model used in the handoff entry.

Spec Kit commands are in `.opencode/commands/speckit.*.md`; the agents are in `.opencode/agents/`. To refresh Spec Kit: `uvx --from git+https://github.com/github/spec-kit.git@<tag> specify init --here --force --integration opencode --script sh`, then restore `.specify/memory/constitution.md` and check `git diff` before committing.
