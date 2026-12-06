---
name: public-safety-reporting
description: "Report dated crime incident counts by category near a DC address from MPD open data, with required context and caveats. Use when a renter asks about safety or crime near an apartment."
---

# Public Safety Data Reporting

## Source

MPD Crime Incidents datasets on Open Data DC (yearly and last-30-days). See `docs/07-data-sources-and-apis.md`.

## Procedure

1. Radius **400 m** around the listing; period **past 12 months** (state exact dates).
2. Count incidents by category (e.g. theft from auto, theft/other, motor vehicle theft, burglary, robbery, assault with a dangerous weapon, homicide, sex abuse, arson).
3. Compare to a citywide rate for an equivalent area, as a ratio (e.g. "1.4× the citywide average for a 400 m area").
4. Optionally show trend vs. the prior 12 months.

## Output

```
Reported incidents within 400 m, <start>–<end> (MPD via Open Data DC, retrieved <date>):
- <category>: <n>
...
Compared with citywide average for a same-size area: <ratio>
Context: Reported incidents reflect what is reported and recorded, not a complete measure of safety. Consider visiting at different times of day.
```

## Rules

- Never label an area "safe", "unsafe", "dangerous" or "good". Give numbers, let the renter decide.
- Never combine crime data with demographics.
- Building security features (controlled entry, cameras, staffed desk, lighting) may be listed as unit facts.

---
*Shared skill S09. Used by: fair-housing-officer, location-agent, public-safety-analyst.*
