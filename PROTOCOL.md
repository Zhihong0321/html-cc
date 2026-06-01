# Command Center — Operating Protocol

This is the contract every AI agent follows when working in a project that has a
Command Center. The board lives at `command-center/board.js` and is rendered by
`index.html`. **The board is the settled, archived truth — NOT the live chat.**
The conversation still happens in your CLI (Claude Code, Codex, etc.); the board
is the official record.

## Ownership lanes (never violate)
| Field         | Owner  | Your permission as the AI                          |
|---------------|--------|----------------------------------------------------|
| `guardrails`  | Human  | Obey. **Never edit.**                              |
| `spec`        | Human  | **Only** append to `spec.proposals`.               |
| `status`      | AI     | Regenerate from observed truth each session.       |
| `history`     | AI     | **Append-only.** Never rewrite past entries.       |
| `engine`      | Shared | Update when registering a sub-agent / skill / MCP. |

Single writer per field = no conflicts, no locking.

## The loop
**START of session**
1. Read `command-center/board.js` in full.
2. Treat every `guardrails[]` entry as a HARD constraint for this session.

**DURING work**
3. Obey guardrails. If a task cannot be done without breaking one, **STOP and ask
   the human.** Never break a rule silently.

**END of each meaningful unit of work** (a feature, a fix, a milestone)
4. Regenerate `status` from **observed reality** — run/inspect tests, builds, files.
   Set each component's `status` to `Planned | In-Progress | Done | Broken`.
5. Append one `history` entry (newest first) describing what changed.
6. Update `project.lastUpdated` (date) and `project.updatedBy` (your agent name).

## The evidence rule (this is what makes the board trustworthy)
Every `status` and `history` claim MUST carry **observed** evidence:
test result, file path, command output, or commit hash. Never write "Done"
because you believe it works — write it because you observed it pass.
If you could not verify something, list it in `status.needsConfirmation` —
**never guess silently.**

## Spec changes
If you think the spec should change, append to `spec.proposals` and tell the
human. Do not edit `spec.features`, `spec.stack`, or `spec.outOfScope` directly.
