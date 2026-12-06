---
name: dc-geocoding
description: "Turn a DC address into coordinates, quadrant, ward, ANC and neighborhood cluster using the DC Master Address Repository. Use whenever a listing or commute destination needs a location."
---

# DC Geocoding (MAR)

Use the DC Master Address Repository (MAR) geocoder as the primary source for DC addresses; it returns coordinates plus ward, ANC, neighborhood cluster and handles quadrant ambiguity. See `docs/07-data-sources-and-apis.md`.

## Procedure

1. Normalize the address; require a quadrant (NW/NE/SE/SW). If missing, return candidates in each quadrant and ask.
2. Query MAR (or a fallback geocoder for addresses outside DC, e.g. the Pentagon or Bethesda).
3. Return:

```json
{"input": "", "matched_address": "", "lat": 0, "lon": 0, "quadrant": "", "ward": null,
 "anc": null, "neighborhood_cluster": null, "confidence": "exact|interpolated|approximate", "source": "MAR", "retrieved_at": ""}
```

4. Add the popular neighborhood name as an alias (e.g. cluster "Columbia Heights, Mt. Pleasant, Pleasant Plains, Park View").

## Common commute anchors

US Capitol, House/Senate office buildings, Federal Triangle, L'Enfant Plaza, Navy Yard, NoMa, State Dept (Foggy Bottom), Pentagon (VA), NIH/Walter Reed (MD), Georgetown U, GWU, Howard, American U, Catholic U, Gallaudet, Downtown/K Street, National Landing (VA), DCA, IAD, BWI. See `docs/05-dc-neighborhoods.md`.

## Rules

- Never guess coordinates. If no match, return `null` with the reason.

---
*Shared skill S05. Used by: data-engineer, location-agent, neighborhood-planner, public-safety-analyst, research-agent, transit-analyst.*
