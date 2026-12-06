---
name: recommendation-explanations
description: "Turn apartment scores and agent findings into plain-language recommendations: headline, why it fits, tradeoffs, score breakdown, comparison table and cited sources. Use when presenting a shortlist or final recommendation to a renter."
---

# Recommendation Explanation Writer

## Per apartment

```
### #<rank> <address, unit> — $<rent>/mo (<score>/100)
**<Headline: best for X>**
Why:
- <concrete fact with number> [source]
- ...
Tradeoffs:
- <concrete downside>
Score: affordability <n> · value <n> · commute <n> · amenities <n> · neighborhood <n> · quality <n>
Flags: <none | list>
```

## Shortlist summary

1. One-paragraph overview ("Top 5 of 34 matches; best overall is #1 because…").
2. Comparison table (rows from `docs/08-scoring-and-evaluation.md`: advertised rent, net effective, all-in, move-in cost, sq ft, $/sq ft, commute per destination, nearest Metro, laundry, parking, pets, rent control, flags, score).
3. "Held back" list with reasons (e.g. scam risk).
4. Suggested next steps (tours, questions, messages via the Communication Agent).

## Rules

- Every number must trace to an agent result with a source (`source-grounding`).
- Facts vs estimates: label estimates.
- Plain language, no jargon without explanation; 2–4 "why" bullets, 1–3 tradeoffs.
- Apply `fair-housing-guardrails` wording rules.

---
*Shared skill S21. Used by: project-manager-agent, prompt-designer, scoring-scientist, ux-designer.*
