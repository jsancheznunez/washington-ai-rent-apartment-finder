---
name: open-data-dc
description: "Query DC government open datasets: crime incidents, building permits, property tax records (owner, year built, units), business licenses, housing inspections, 311 requests, floodplains, affordable housing. Use when an agent needs official DC data about a location or building."
---

# Open Data DC Access

Portal: **opendata.dc.gov** (ArcGIS Hub; mirrored on catalog.data.gov). Datasets are available as GeoJSON/CSV and ArcGIS REST feature services. Inventory: `docs/07-data-sources-and-apis.md`.

## Datasets and uses

| Dataset | Used for |
|---|---|
| Crime Incidents (yearly, last 30 days) | `public-safety-reporting` |
| Building Permits (yearly, last 30 days) | Construction near a listing |
| Address Points / MAR | Geocoding |
| Wards, ANCs, Neighborhood Clusters, Quadrants | Geography joins |
| Integrated Tax System Public Extract / owner polygons | Owner of record, year built, unit count → `rent-control-estimator`, scam checks |
| Basic Business Licenses | Rental license check |
| DOB inspections / housing code violations | Building quality (confirm dataset availability) |
| Affordable Housing projects, IZ | Affordable inventory |
| 311 service requests | Pest, trash, noise complaint patterns |
| Floodplains | Flood risk |

## Procedure

1. Find the dataset on the portal; note its last-updated date.
2. Query by location (point + radius, or polygon) using the feature service.
3. Return only the fields needed, plus `dataset`, `query`, `retrieved_at`, `dataset_updated_at`.

## Rules

- Endpoint paths from third-party API directories are unverified; confirm on opendata.dc.gov.
- If a dataset can't be reached, say so — don't substitute guesses.

---
*Shared skill S10. Used by: apartment-analyst, data-engineer, location-agent, neighborhood-planner, public-safety-analyst, research-agent, tenant-attorney, unit-quality-inspector.*
