---
name: scoring-ranking
description: "Apply the weighted apartment scoring model (affordability, value, commute, amenities, neighborhood fit, building quality) with hard filters, penalties and missing-data rules to rank apartments. Use when producing a ranked shortlist."
---

# Scoring & Ranking Engine

Full model: `docs/08-scoring-and-evaluation.md`.

## Stage 1 — hard filters (pass/fail)

Beds ≥ required; rent ≤ max (or approved stretch); available in move-in window; pet policy fits; no deal-breakers; accessibility needs met; scam risk not high / not blocked.

## Stage 2 — weighted score (0–100)

| Component | Source | Score rule | Default weight |
|---|---|---|---|
| Affordability | Budget Agent | 100 at all-in ≤ 80% of budget → 0 at 110% (linear) | 30% |
| Value | Budget Agent | Percentile vs comparables (cheaper = higher) | 10% |
| Commute | Location Agent | 100 at ≤ 50% of max minutes → 0 at 120% (weighted by destination) | 25% |
| Amenities fit | Apartment Analyst | `unit-comparison` fit score | 15% |
| Neighborhood fit | Location Agent | Match to stated lifestyle preferences only | 10% |
| Building quality | Apartment Analyst / Research Agent | Licensed, no serious open violations, rent-control benefit | 10% |

Weights come from the renter's priorities and must sum to 100%.

## Adjustments

−10 stale listing (> 14 days); −5 per medium red flag; +5 likely rent controlled; +3 verified photos and floor plan.

## Missing data

Use the **median of the candidate set** for that component and mark `low_confidence`. Never 0 or 100.

## Output

```json
[{"listing_id": "", "score": 0, "components": {"affordability": 0, "value": 0, "commute": 0,
  "amenities": 0, "neighborhood": 0, "quality": 0}, "adjustments": [], "low_confidence": []}]
```

Sorted descending; ties broken by lower all-in cost.

---
*Shared skill S20. Used by: ai-architect, project-manager-agent, scoring-scientist.*
