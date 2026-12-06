---
name: agent-coordination
description: "Plan multi-agent work: break a request into tasks, pick which agents to call, run independent tasks in parallel, merge results, resolve conflicts between agents, and retry or degrade gracefully on failures. Use when coordinating several agents toward one answer."
---

# Agent Task Coordination

Workflow background: `docs/03-collaboration-workflow.md`.

## Procedure

1. **Plan** — list the sub-questions; map each to the one agent whose job it is. Don't call an agent whose output won't change the answer.
2. **Brief** — every task message includes: the goal, the renter profile or context, the exact output format wanted, and a deadline/size limit. Agents start with no memory of this conversation.
3. **Fan out** — run independent tasks in parallel; run dependent tasks in order (search → enrich → rank).
4. **Collect** — check each result has sources and the requested format; re-ask once if not.
5. **Resolve conflicts** with this precedence:
   - Legal/fair-housing/scam blocks win over everything.
   - Measured data beats listing claims.
   - Newer data beats older (show both if within 7 days).
   - If experts disagree on judgment, present both views and say which you favour and why.
6. **Degrade gracefully** — if an agent fails or times out, retry once, then deliver the answer with that section marked "not available".
7. **Escalate to the user** before relaxing requirements, contacting anyone, or sharing user data.

## Task message template

```
Goal: <one sentence>
Context: <profile / listing ids / prior findings>
Return: <format>
Limits: <length, sources required>
```

---
*Shared skill S23. Used by: ai-architect, expert-orchestrator, product-manager, project-manager-agent.*
