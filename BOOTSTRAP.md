# Bootstrap — how an AI agent starts a Command Center

Point any AI coding agent at this repo and paste **one** of the prompts below.
The agent fills in `command-center/board.js`; you watch it in `index.html`.

> Before coding anything, the agent must read [`PROTOCOL.md`](PROTOCOL.md) and obey
> the ownership lanes and the evidence rule.

---

## A) Fresh project

```
Read PROTOCOL.md, then initialize this project's Command Center.

1. Ask me up to 5 questions to pin down: the goal, target features, the stack,
   hard constraints (guardrails), and what's out of scope.
2. Fill command-center/board.js using my answers:
   - project.name + project.goal
   - guardrails[]  (my hard rules — you will obey these and never edit them)
   - spec.stack, spec.features (all done:false), spec.outOfScope
   - status.snapshot = "Project initialized, nothing built yet";
     status.components = [] ; everything Planned
   - history[] = one entry: "Command Center initialized" with today's date
   - set project.lastUpdated + project.updatedBy
3. Show me guardrails + spec for approval. Do NOT write feature code yet.
```

## B) Existing repo

```
Read PROTOCOL.md, then initialize a Command Center for this EXISTING repo.

1. Scan the codebase and reverse-engineer the board:
   - spec: infer project.goal, the stack, and features that already exist
     (mark existing ones done:true)
   - status: list real components; set each status from OBSERVED truth
     (does it build? do tests pass?) with evidence — never guess
   - guardrails: propose sensible hard rules based on the stack you actually find
2. Fill command-center/board.js with the above.
3. history[]: one entry summarizing the current state as of today, with evidence.
4. Anything you could NOT verify goes in status.needsConfirmation — do not guess.
5. Show me the result. Do NOT change any code.
```

---

## Viewing the board
Double-click `index.html` (no server needed). Refresh after the agent updates the
board. Status colors: grey = Planned, amber = In-Progress, green = Done, red = Broken.

## Registering a low-cost sub-agent (optional, Phase 2)
To offload cheap work (verification, summaries, board upkeep) to a free/low-cost
CLI, tell your main agent:

```
Handshake-test the CLI `<command>`: run a trivial prompt, confirm it responds,
and record it in engine.subAgents as { name, command, goodFor, status:"ok" }.
From now you may delegate low-stakes/low-ambiguity tasks to it; escalate anything
uncertain back to yourself.
```
