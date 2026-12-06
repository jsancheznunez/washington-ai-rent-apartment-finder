---
name: listing-search
description: "Search permitted rental listing sources for Washington, DC apartments and convert results into the standard Listing record. Use when finding apartments that match a renter's filters."
---

# Listing Search & Normalization

Find real, current DC rental listings and convert each into a standard record. Background: `docs/07-data-sources-and-apis.md`.

## Allowed sources (in order of preference)

1. Licensed listing APIs (e.g. RentCast) when an API key is configured.
2. Listings the renter pastes (URL or text) — mark `source: user_provided`.
3. Affordable housing directories (DC Housing Search, DHCD IZ lists, DCHA) for voucher/IZ renters.
4. Public web search for property websites, only to *find* listings; respect each site's terms. Do **not** scrape sites that prohibit it (e.g. Zillow).

## Procedure

1. Build hard filters from the renter profile: max rent, min bedrooms/bathrooms, move-in window, pets, deal-breakers.
2. Query sources; collect up to ~50 candidates.
3. Normalize each into the record below. Unknown fields stay `null` — never guess.
4. Run `listing-dedup-freshness`.
5. If fewer than 10 match, propose relaxations (budget +$150, adjacent neighborhoods, later move-in) for the renter to approve. Never relax silently.

## Listing record

```json
{
  "id": "", "source": "", "source_url": "", "retrieved_at": "ISO-8601",
  "address": "", "unit": null, "quadrant": "NW|NE|SE|SW", "lat": null, "lon": null,
  "rent": null, "concessions": null, "beds": null, "baths": null, "sqft": null,
  "available_date": null, "amenities": [], "pet_policy": null,
  "fees": {"application": null, "deposit": null, "amenity": null, "parking": null, "pet": null},
  "photos": [], "contact": null, "flags": []
}
```

## Rules

- Never fabricate a listing, address, price or contact.
- Always include the quadrant; DC addresses repeat across quadrants.
- Pass any suspicious listing to `scam-detection`.

---
*Shared skill S03. Used by: data-engineer, leasing-broker, market-economist, research-agent.*
