---
name: commute-routing
description: "Compute door-to-door commute times by transit, walking, biking and driving from an apartment to the renter's destinations, and the monthly commute cost. Use when comparing apartments on commute."
---

# Commute Routing

## Procedure

1. Inputs: listing coordinates; each destination with mode, max minutes and weight.
2. Route at a standard time: weekday **8:30 am departure** (and 5:30 pm return if asked).
3. Use a routing engine (OpenTripPlanner with WMATA GTFS + OSM, or a licensed routing API). If no routing tool is available, estimate from distance and nearest Metro and label it **estimate**.
4. Report per destination: total minutes, walk minutes, transfers, lines used, and whether it meets the renter's max.
5. Monthly cost: Metro fares × ~21 workdays × 2 (use current WMATA fare tables), or parking + gas for driving; $0 for walk/bike (note Capital Bikeshare membership if used).

## Output

| Destination | Mode | Minutes | Route | Meets max? | Monthly cost |
|---|---|---|---|---|---|

## Rules

- Measured routing beats listing claims ("5 min to Metro"); report any mismatch.
- Label estimates clearly; cite the routing source and date.

---
*Shared skill S06. Used by: budget-agent, data-engineer, location-agent, transit-analyst.*
