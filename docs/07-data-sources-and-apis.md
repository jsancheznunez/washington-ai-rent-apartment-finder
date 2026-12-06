# 07 — Data Sources & APIs

Inventory of data the agents need, where it can come from, and the access constraints. **Check each provider's current terms of service and pricing before integrating; several listing sites prohibit scraping.**

## 1. Rental listings (Listing Scout)

| Source | Access | Notes |
|--------|--------|-------|
| **RentCast API** | Commercial API with key ([docs](https://developers.rentcast.io)) | Property records, rent estimates, active rental listings; paid tiers |
| **Zillow (Bridge / rentals)** | Restricted; approved partners only | Bridge API is MLS/broker data; rentals syndication is for posting, not search. Do not scrape |
| **Realtor.com / Apartments.com / Trulia via RapidAPI wrappers** | Third-party, unofficial | Terms and legality uncertain; avoid for production |
| **Bright MLS (RESO Web API)** | Via licensed broker/IDX agreement | Authoritative DC-area MLS including rentals; requires brokerage relationship |
| **Property manager feeds** | Direct partnerships (ILS feeds, often MITS XML) | Best quality for large buildings |
| **User-submitted listings** | User pastes a URL or text | Parse with permission; mark source as user-provided |
| **Affordable housing** | DC Housing Search (dchousingsearch.org), DHCD IZ unit lists, DCHA | Critical for voucher/IZ users |

**v1 recommendation:** RentCast (or similar licensed API) for market listings + user-pasted URLs + affordable housing directories. Add MLS via a broker partner later.

## 2. DC government open data (Neighborhood & Compliance)

Portal: **Open Data DC** (opendata.dc.gov, ArcGIS Hub; also mirrored on catalog.data.gov). Datasets are available as GeoJSON/CSV and ArcGIS REST feature services.

| Dataset | Use |
|---------|-----|
| Crime Incidents (by year, and last 30 days) — MPD | Incident counts near a listing |
| Building Permits (by year, last 30 days) — DOB | Construction noise, new development |
| Address Points / Master Address Repository (MAR) | Canonical geocoding, SSL, ward, ANC, cluster |
| Neighborhood Clusters, Wards, ANCs, Quadrants | Geography joins |
| Integrated Tax System Public Extract / Owner Polygons | Owner name, year built, unit counts (rent-control likelihood) |
| Basic Business Licenses | Rental license check |
| Housing code / DOB inspections & violations | Building quality signal (availability to be confirmed) |
| Affordable Housing (projects, IZ) | Affordable inventory |
| Grocery stores, parks, recreation centers, libraries | Amenities |
| Capital Bikeshare stations | Bike access (also via GBFS feed) |
| 311 service requests | Pests, trash, noise complaint patterns |
| Floodplains (FEMA / DOEE) | Flood risk |

The **DC MAR geocoder API** should be the primary geocoder for DC addresses (returns ward/ANC/cluster and handles quadrant ambiguity).

## 3. Transit & commute

| Source | Access | Use |
|--------|--------|-----|
| **WMATA Developer API** (developer.wmata.com) | Free key | Stations, lines, entrances, real-time predictions, fares |
| **WMATA GTFS / GTFS-RT** | Free | Rail + bus schedules for routing |
| **DC Circulator / DC Streetcar GTFS** | Free (verify current service; Circulator service was reduced/ended in 2025) | Supplemental routes |
| **Capital Bikeshare GBFS** | Free, open | Dock locations and availability |
| **Routing engine** | Self-host OpenTripPlanner (GTFS + OSM) or Google Routes / Mapbox (paid) | Door-to-door commute times by mode |
| **MARC / VRE GTFS** | Free | Suburban commuter rail destinations |

## 4. Walkability, POIs and maps

| Source | Access | Use |
|--------|--------|-----|
| **Walk Score API** | Key required; server-side calls; US & Canada ([docs](https://www.walkscore.com/professional/api.php)) | Walk/Transit/Bike scores; branding and display rules apply |
| **OpenStreetMap / Overpass** | Open (ODbL) | Groceries, cafes, gyms, parks |
| **Google Places / Mapbox / Foursquare** | Paid | Richer POI data and hours |
| **Mapbox / MapLibre + OSM tiles** | Free/paid | Map UI |

## 5. Market comparables (Budget Advisor)

- Live listing aggregates (from section 1) — primary.
- Published indices for context: Zillow Observed Rent Index (ZORI, free CSV downloads), Apartment List rent estimates, HUD Fair Market Rents and Small Area FMRs (for voucher context), Census ACS median gross rent by tract.

## 6. Utilities & costs

- Pepco (electric), Washington Gas, DC Water rate schedules — for utility estimates.
- WMATA fare tables for commute cost.

## Data handling rules

- Store `source`, `source_url`, `retrieved_at`, and `license` for every record.
- Cache listings ≤ 24 h; government datasets refreshed daily or weekly depending on update cadence.
- Do not display demographic data (race, ethnicity, income composition of residents) in the product. See [10](10-risks-compliance-ethics.md).
- Respect robots.txt and terms of service; no scraping of sites that prohibit it.

## Sources

- [RentCast API docs](https://developers.rentcast.io)
- [Walk Score Professional — APIs](https://www.walkscore.com/professional/walk-score-apis.php)
- [Data.gov — DC data harvest (crime incidents, building permits)](https://catalog.data.gov/harvest/dc-data?page=6)
- [DC Open Government](https://dc.gov/open-government)
- [publicapi.dev — DC Open Data API listing](https://publicapi.dev/district-of-columbia-open-data-api) (third party; endpoints unverified)
- [ScrapingBee — Best Real Estate APIs for Developers in 2026](https://www.scrapingbee.com/blog/best-real-estate-apis-for-developers/)
- [Scrapfly — Best real estate data APIs](https://scrapfly.io/blog/posts/best-real-estate-data-apis)
