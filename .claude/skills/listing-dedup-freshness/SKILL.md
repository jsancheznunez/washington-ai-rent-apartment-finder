---
name: listing-dedup-freshness
description: "Merge the same apartment seen on several sites into one record and flag stale listings. Use after collecting listings and before ranking them."
---

# Listing De-duplication & Freshness Check

## De-duplication

Build a `dedupe_key` = normalized street address + quadrant + unit (lowercase, abbreviations expanded: St→street, Ave→avenue, NW kept). When the unit is missing, match on address + beds + baths + sqft (±5%) + rent (±3%).

When merging:
- Keep every `source_url` in a `sources` list.
- Use the most recent `retrieved_at` price; if two sources within 7 days disagree on price, keep both and note it.
- Union amenities and photos.

## Freshness

| Age since `retrieved_at` or last verified | Status |
|---|---|
| ≤ 3 days | fresh |
| 4–14 days | aging — re-check before recommending |
| > 14 days | stale — re-verify or show with a "may no longer be available" badge |

## Output

Return the merged list with `dedupe_key`, `sources[]`, `freshness` and a count line:
`Merged N raw results into M unique listings (K stale).`

---
*Shared skill S04. Used by: data-engineer, leasing-broker, project-manager-agent, research-agent.*
