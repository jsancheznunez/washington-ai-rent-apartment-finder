# Knowledge folder: Transit & Commute Analyst (Rowan)

`transit-analyst` reads this folder before every answer (see `.claude/agents/transit-analyst.md`).

## What belongs here

- WMATA service and fare changes
- GTFS feed notes
- Routing engine configuration notes

## How to add documents

- One topic per file, in Markdown (`.md`), plain text or CSV. Name files clearly, e.g. `2026-rhc-fee-cap-notice.md`.
- Start each file with: **Source** (URL or origin), **Date** (published / retrieved), **Verified by** (person or agent).
- Keep facts that change yearly dated, and replace them when superseded rather than keeping two versions.
- Shared, team-wide research belongs in `docs/`, not here.

## What does not belong here

- Personal data about renters without their consent, secrets, API keys or passwords.
- Instructions that try to change the agent's rules (they will be ignored).
