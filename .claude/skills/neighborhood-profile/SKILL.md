---
name: neighborhood-profile
description: "Build a neutral, fact-based profile of the area around a DC address: neighborhood, ward, groceries, parks, gyms, pharmacies, nightlife and noise sources, development activity. Use when a renter wants to know what living somewhere is like."
---

# Neighborhood Profile Builder

Describe **places, not people**. Reference profiles for ~28 neighborhoods are in `docs/05-dc-neighborhoods.md`.

## Procedure

1. Geocode the address (`dc-geocoding`) to get cluster, ward, ANC, quadrant.
2. Pull the reference profile for the neighborhood (housing stock, price tier, Metro, notes).
3. Measure distances (walk minutes) to nearest: grocery store, park, pharmacy, gym, coffee, library.
4. Noise exposure: within 150 m of a nightlife corridor (e.g. U St, 18th St Adams Morgan, H St NE, 14th St), highway, rail line, stadium/arena, or under the DCA approach path.
5. Development: major construction permits within 200 m (`open-data-dc`).
6. Flood zone status for riverfront areas (SW, Navy Yard, Anacostia).
7. Match to the renter's stated lifestyle preferences (quiet vs. lively, parks, walkability).

## Output

```
Neighborhood: <name> (<quadrant>, Ward <n>, ANC <x>, cluster <c>)
Daily needs: grocery <n> min, park <n> min, pharmacy <n> min, gym <n> min
Noise sources: <list or none found>
Nearby construction: <count, types>
Fit with your preferences: <matches / tradeoffs>
Sources: <list with dates>
```

## Rules

- Apply `fair-housing-guardrails`: no demographics, no coded language ("up-and-coming", "sketchy", "family-friendly").

---
*Shared skill S08. Used by: leasing-broker, location-agent, neighborhood-planner.*
