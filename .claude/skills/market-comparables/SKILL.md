---
name: market-comparables
description: "Find comparable DC rentals and place an apartment's price within its neighborhood and bedroom range (percentile, $/sq ft, above/below median). Use when judging whether a rent is a good deal."
---

# Market Comparables Analysis

Background on DC rent levels: `docs/04-dc-rental-market.md` (figures there are dated context only — use live comparables).

## Procedure

1. Comparable set: same neighborhood cluster, same bedroom count, active or leased within 90 days.
2. Need ≥ 15 comps. If fewer, widen to adjacent clusters, then to a 1.5 km radius, and say so.
3. Compute median rent, median $/sq ft, and the listing's percentile.
4. Adjust notes for building class: new Class A high-rise vs. older (often rent-controlled) mid-rise vs. rowhouse unit.
5. Compare **net effective** rent when concessions exist (from `true-cost-calculator`).

## Output

```
Comparables: <n> <beds>BR in <area> (<how the set was built>)
Median rent: $<x> | Median $/sq ft: $<y>
This listing: $<rent> (<percentile>th percentile) → below | at | above market
Notes: <building class, concessions, seasonality>
Sources: <list with dates>
```

## Rules

- Seasonality: May–August is peak; Nov–Feb has more concessions. Mention when relevant.
- Never present a published average as a live comparable.

---
*Shared skill S11. Used by: apartment-analyst, budget-agent, leasing-broker, market-economist, renter-finance-advisor, scoring-scientist.*
