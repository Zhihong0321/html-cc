/* ============================================================================
 * COMMAND CENTER — BOARD (single source of truth)
 * ----------------------------------------------------------------------------
 * This file IS the project board. index.html renders it. The AI agent keeps it
 * updated per PROTOCOL.md. It is plain data on a global so index.html works by
 * double-click (no server needed).
 *
 * OWNERSHIP LANES (do not violate — this is what prevents conflicts):
 *   guardrails  -> HUMAN owns. AI must obey, must NOT edit.
 *   spec        -> HUMAN owns. AI may ONLY append to spec.proposals.
 *   status      -> AI owns.  Regenerate from OBSERVED truth every session.
 *   history     -> AI owns.  Append-only. Never rewrite past entries.
 *   engine      -> SHARED config (sub-agents / skills / mcp).
 *
 * STATUS values: "Planned" | "In-Progress" | "Done" | "Broken"
 * EVIDENCE rule: every status/history claim needs OBSERVED proof
 *   (test result, file path, command output, commit hash) — never "I did it".
 * ========================================================================== */
window.COMMAND_CENTER = {
  project: {
    name: "(uninitialized)",
    goal: "Run a bootstrap prompt from BOOTSTRAP.md to fill this in.",
    lastUpdated: "",
    updatedBy: ""
  },

  // HUMAN-OWNED. AI obeys, never edits.
  guardrails: [
    // { "id": 1, "rule": "Vanilla JS + CSS only — no frameworks", "type": "hard" }
  ],

  // HUMAN-OWNED. AI may only append to `proposals`.
  spec: {
    stack: "",
    features: [
      // { "name": "Login flow", "done": false }
    ],
    outOfScope: [],
    proposals: [] // AI writes suggested spec changes here, awaiting human approval
  },

  // AI-OWNED. Regenerated each session from observed reality.
  status: {
    snapshot: "Not initialized yet.",
    components: [
      // { "name": "auth", "status": "Done", "evidence": "tests 8/8 pass, src/auth.js" }
    ],
    activeNext: [],
    knownIssues: [],
    needsConfirmation: [] // things the AI could NOT verify — never guess silently
  },

  // AI-OWNED. Append-only, reverse-chronological (newest first).
  history: [
    // { "date": "2026-06-01", "title": "Command Center initialized", "changes": ["..."], "evidence": "commit a1b2c3d" }
  ],

  // SHARED config.
  engine: {
    subAgents: [],   // registered low-cost CLIs: { name, command, goodFor, status }
    skills: [],
    mcp: []
  }
};
