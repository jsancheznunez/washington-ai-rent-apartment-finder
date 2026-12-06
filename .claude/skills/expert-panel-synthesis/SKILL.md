---
name: expert-panel-synthesis
description: "Combine answers from several expert agents into one coherent answer: reconcile agreements and disagreements, keep citations, surface risks and open questions, and give a clear recommendation. Use after consulting two or more experts on the same question."
---

# Expert Panel Synthesis

## Procedure

1. **Collect** each expert's answer with its sources and confidence.
2. **Align** — group points into: consensus, complementary (different angles), and conflicts.
3. **Resolve conflicts:**
   - Legal, fair-housing, privacy and scam concerns take precedence over convenience or cost.
   - Prefer the expert whose domain owns the question (e.g. tenant attorney on law, economist on prices).
   - If still unresolved, show both positions and state your recommendation and why.
4. **Ground** — keep citations; drop uncited claims or mark them as expert opinion.
5. **Write** the combined answer.

## Output

```
## Answer
<direct answer / recommendation in 2–5 sentences>

## What the experts said
- **<Expert>**: <key point> [source]
- ...

## Where they disagree (if any)
- <issue>: <expert A view> vs <expert B view> → <resolution>

## Risks & compliance notes
- <fair housing / legal / privacy / scam notes>

## Open questions / next steps
- ...

Experts consulted: <list>
```

Keep it shorter than the sum of the inputs. No repetition.

---
*Shared skill S28. Used by: expert-orchestrator, project-manager-agent.*
