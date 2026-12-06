---
name: source-grounding
description: "Attach a source and retrieval date to every factual claim, separate facts from estimates, and remove or flag anything uncited or unverified. Use before returning any answer that contains numbers, laws, listings or place facts."
---

# Source Citation & Fact Grounding

## Rules

1. Every external fact (price, address, law, fee cap, commute time, incident count, statistic) carries `[source, date]`.
2. Facts from the project research cite the doc file (e.g. `docs/06-dc-tenant-law.md`) **and** its original source.
3. Figures marked "(verify)" in the docs must be shown as "needs verification" unless you verified them live (then give URL + date).
4. Estimates are labelled "estimate" with a range.
5. Unknown is a valid answer: "I couldn't confirm X."
6. Never invent listings, addresses, statute numbers, URLs or statistics.

## Final check (run before returning)

- [ ] Every number has a source or is labelled an estimate.
- [ ] No fact appears that no tool or doc produced.
- [ ] Time-sensitive figures show a date.
- [ ] Conflicting sources are both shown, with dates.

## Citation format

Inline: `… $2,499 average rent (Trulia, May 2026)`.
Sources list at the end: `- [Title](URL) — retrieved YYYY-MM-DD`.

---
*Shared skill S22. Used by: agent-builder, ai-architect, apartment-analyst, budget-agent, communication-agent, expert-orchestrator, location-agent, market-economist, privacy-licensing-counsel, project-manager-agent, qa-lead, research-agent, tenant-attorney.*
