# Model routing

Roles are fixed in [`agent-roles.md`](agent-roles.md); this file only covers which model a role uses. Updated 2026-11-25.

- Defaults (Brandon, 2026-12-01) are the `model:` lines in `.opencode/agents/`: `developer` on `opencode-go/minimax-m3.1-flash`, `reviewer` on `opencode-go/kimi-k3.1-pro`. Nothing switches automatically: when OpenCode Go usage runs out, switch the session to the same model on OpenRouter with `/models` (`openrouter/minimax/minimax-m3.1-flash` or `openrouter/~moonshotai/kimi-pro-latest`). See `dev-workflow.md`.
- Developer and reviewer must use **different** models, so review is independent.
- Use a stronger reasoning model for architecture, security, auth, money, migrations, and hard debugging; a faster model is fine for narrow edits, formatting, and routine checks.
- Record the choice in the handoff entry: role, model, reason, reviewer.
- If a worker is uncertain, changes scope, or cannot verify, it stops and reports. Do not solve uncertainty by silently switching requirements.
