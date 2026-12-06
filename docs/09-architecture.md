# 09 — System Architecture

Proposed v1 architecture. Engineers may change details, but should keep the agent boundaries and message contracts from [02](02-team-of-six.md) and [03](03-collaboration-workflow.md).

## High-level

```
┌──────────────┐   HTTPS/WebSocket   ┌──────────────────────────────────────────┐
│  Web app     │◄──────────────────►│  API / Orchestrator service              │
│  (chat, map, │                     │  ┌────────────┐  ┌────────────────────┐  │
│  compare UI) │                     │  │ Lead Broker │─►│ Task queue / bus   │  │
└──────────────┘                     │  └────────────┘  └─────────┬──────────┘  │
                                     │   Concierge          ┌──────┴───────┬──────────┬──────────┐
                                     │                      ▼              ▼          ▼          ▼
                                     │                   Scout     Neighborhood   Budget   Compliance
                                     └──────────────────────┬──────────────┬──────────┬──────────┬──┘
                                                            ▼              ▼          ▼          ▼
                                              Tool layer: listings API, MAR geocoder, WMATA/GTFS,
                                              router (OTP), Open Data DC, Walk Score, knowledge base
                                                            │
                                          ┌─────────────────┴──────────────────┐
                                          │ Postgres + PostGIS │ Redis cache    │
                                          │ Vector store (law KB, docs)        │
                                          └────────────────────────────────────┘
```

## Components

- **LLM agents:** each of the six is an LLM with its own system prompt (derived from [02](02-team-of-six.md)), its own tool allowlist, and structured (JSON-schema) outputs. Use the latest Claude models; a smaller/faster model can serve the high-volume enrichment agents, a stronger model for the Lead Broker and Compliance.
- **Orchestrator:** deterministic code drives the pipeline in [03](03-collaboration-workflow.md) (not free agent-to-agent chat). Fan-out enrichment in parallel with per-task timeouts.
- **Tool layer:** thin, typed wrappers around external APIs. All calls logged with source + timestamp so citations are automatic.
- **Scoring engine:** pure, deterministic code (not an LLM) implementing [08](08-scoring-and-evaluation.md); the LLM writes explanations from its output.
- **Knowledge base:** curated, versioned DC law/fee facts (from [06](06-dc-tenant-law.md)) with `effective_date` and `verified_at`; retrieval for Compliance. A scheduled job flags facts older than their refresh interval (e.g., fee cap annually in January, rent-control cap each spring).
- **Storage:** Postgres + PostGIS for listings, geographies and spatial joins; Redis for API caching; object storage for photos/docs.
- **Jobs:** daily ingest of Open Data DC datasets, GTFS refresh, saved-search re-runs and alerts.

## Core data model (abbreviated)

```
RenterProfile(id, budget_max, all_in_max, move_in_start, move_in_end, beds_min, baths_min,
              pets[], commute_destinations[{label, lat, lon, mode, max_min, weight}],
              must_haves[], nice_to_haves[], deal_breakers[], voucher{bedroom_size, payment_standard},
              accessibility[], weights{affordability, value, commute, amenities, neighborhood, quality})

Listing(id, dedupe_key, source, source_url, retrieved_at, address, unit, quadrant, lat, lon,
        rent, concessions, beds, baths, sqft, available_date, amenities[], pet_policy,
        fees{application, deposit, amenity, parking, pet}, photos[], contact, status)

NeighborhoodReport(listing_id, cluster, ward, anc, commutes[], metro[], amenities{}, noise{},
                   incidents{period, radius_m, by_category}, permits[], sources[])

CostBreakdown(listing_id, gross_rent, net_effective_rent, utilities_est{low,high}, fees_monthly,
              all_in_monthly, move_in_total, market_percentile, sources[])

ComplianceReport(listing_id, status{ok|warn|blocked}, scam_risk, license_status,
                 rent_control_likelihood, flags[], lease_notes[], questions_to_ask[], sources[])

Shortlist(profile_id, items[{listing_id, score, components{}, headline, why[], tradeoffs[]}], created_at)
```

## Non-functional requirements

- **Latency:** first shortlist < 60 s for ~50 candidates; stream progress to UI.
- **Privacy:** minimal PII; encrypt profile data; user can delete all data. No selling of renter data.
- **Observability:** trace every agent call (inputs, outputs, tool calls, tokens, latency).
- **Cost control:** cache enrichment per listing (shared across users where not profile-specific: neighborhood facts, compliance checks).
- **Accessibility:** WCAG 2.2 AA UI.

## Suggested tech stack (v1)

- Frontend: Next.js/React + MapLibre GL.
- Backend: Python (FastAPI) or TypeScript (Node) with an agent SDK; JSON-schema validated tool I/O.
- Routing: OpenTripPlanner with WMATA GTFS + OSM extract for DC region.
- Data: Postgres 16 + PostGIS, Redis, pgvector for the knowledge base.
- Deployment: containerized; secrets in a managed vault; nightly jobs via a scheduler.

## Delivery phases

1. **MVP:** Concierge + Scout (one licensed listing source) + Lead Broker; commute and cost basics.
2. **Full team:** Neighborhood, Budget and Compliance agents; scoring v1; comparison UI.
3. **Trust layer:** scam detection, license checks, lease upload review, QA harness from [08](08-scoring-and-evaluation.md).
4. **Engagement:** saved searches, alerts, tour checklists, voucher-focused flow.
5. **Region:** expand to Arlington, Alexandria, Montgomery and Prince George's (new law KBs).
