---
name: transit-data
description: "Find nearby Metro stations and lines, bus routes, Capital Bikeshare docks and fares for a DC location using WMATA, GTFS and GBFS data. Use when describing transit access for an apartment."
---

# Transit Data (WMATA / GTFS / Bikeshare)

## Sources

- WMATA Developer API (free key): stations, entrances, lines, predictions, fares.
- WMATA GTFS / GTFS-RT: rail and bus schedules.
- Capital Bikeshare GBFS: dock locations and availability.
- DC Streetcar GTFS; verify Circulator status (service reduced/ended in 2025).
- MARC / VRE GTFS for suburban rail.

## Metro lines

Red, Orange, Blue, Silver, Green, Yellow. Station-to-neighborhood reference: `docs/05-dc-neighborhoods.md`.

## Procedure

1. Find the two nearest Metro stations by **walking** distance from the nearest entrance (not straight line).
2. List lines at each station.
3. List bus routes with stops within 400 m, noting frequent corridors (e.g. 16th St, Georgia Ave, 14th St).
4. Count bikeshare docks within 400 m.

## Output

```
Metro: <station> (<lines>) <N> min walk; <station 2> (<lines>) <N> min walk
Bus: <routes within 400 m>
Bikeshare: <N> docks within 400 m
Source: <WMATA/GTFS/GBFS>, retrieved <date>
```

---
*Shared skill S07. Used by: budget-agent, location-agent, neighborhood-planner, transit-analyst.*
