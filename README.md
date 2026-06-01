# HTML Command Center (MVP)

A **single visual source of truth** that an AI coding agent keeps in sync while it
works — so you read project status, guardrails, and completed work on a dashboard
instead of scrolling chat history.

This is the **MVP**: just files. No build, no server, no dependencies. You test
whether an AI-maintained board actually improves your workflow *before* anything
fancier gets built.

## What's here
| File | Purpose |
|------|---------|
| `index.html` | The dashboard. **Double-click to open** — renders the board. |
| `command-center/board.js` | The board itself — single source of truth, AI-maintained. |
| `PROTOCOL.md` | The contract the AI follows (ownership lanes + evidence rule). |
| `BOOTSTRAP.md` | Paste-ready prompts to start a Command Center (fresh repo or existing). |

## The model
Three zones, two faces:

- **Intent** — Guardrails + Spec *(human-owned: what to build, within what limits)*
- **State** — Status + Work History *(AI-owned: where we are, what's done)*
- **Engine** — Sub-agents + Skills/MCP *(shared config: how the AI is set up)*

Two principles make it trustworthy instead of decorative:
1. **Observed state, not declared** — every status/history claim carries evidence
   (test result, file path, commit). The AI reports what it *saw*, not what it *believes*.
2. **The board is the archive, not the chat** — live work stays in your CLI; the
   board is the settled record.

## Quick start
1. Open this repo in your AI coding agent (Claude Code, Codex, etc.).
2. Paste a prompt from [`BOOTSTRAP.md`](BOOTSTRAP.md) — fresh project or existing repo.
3. Double-click `index.html` to watch the board fill in. Refresh after each update.

## What we're testing (the MVP hypothesis)
> Does an AI-maintained, strictly-structured board stay accurate **on its own** and
> become the thing you check instead of the chat scrollback?

Signals it's working: the board stays current without you fixing it; you open it
instead of scrolling; a guardrail makes the agent stop and ask. If you keep having
to repair the board yourself — that's the signal to add the low-cost sub-agent
"janitor" (Phase 2).

## Not in the MVP (deliberately)
Hot-reload, write-back from the UI, model-routing/sub-agent automation, and a
metrics panel are all **Phase 2+** — only justified once the discipline above proves
its worth.
