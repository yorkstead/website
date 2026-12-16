# Agent roles

The full loop is in [`dev-workflow.md`](dev-workflow.md). Updated 2026-11-25; this replaces the earlier Codex/Gemini/Copilot routing.

| Role | Who | Output |
|---|---|---|
| Owner | Brandon | Approves specs; sole merge gate; approves production, migrations, credentials, scope changes |
| Product & architecture partner | ChatGPT | Product discovery, architecture, structured Markdown handoffs; architecture/acceptance review on request |
| Engineering orchestrator | Antigravity (Gemini Neon) | Discusses handoff, finalizes repo specs/plans/tasks, delegates implementation, owns engineering PR review, updates INDEX and handoffs |
| Delegated implementer | Antigravity subagents / OpenCode `developer` agent (`.opencode/agents/developer.md`) | Focused commits, ticked tasks, `verification.md`, draft PR |
| Delegated independent reviewer | Antigravity subagents / OpenCode `reviewer` agent on a different model from the implementer | APPROVE / REQUEST CHANGES with file:line findings |
| Business operations | Claude | Business operations, communications, scheduling, prospecting, and business automations (does not own specs, engineering delegation, or PR approval) |

## Rules
- Only one implementer edits a task at a time; reviewers do not edit.
- Use the reviewer for anything touching security, auth, money, migrations, or release.
- Human approval is required for production changes, destructive data operations, credentials, and scope changes.
- The durable record is the spec, task list, commits, checks, and review, not the model conversation.
