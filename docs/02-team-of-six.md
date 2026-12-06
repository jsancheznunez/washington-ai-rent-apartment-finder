# 02 — The Team of Six Synthetic Employees

The app is organized like a small DC real estate office. Each AI employee is an agent with one clear responsibility, its own tools, and a written output contract (see [03](03-collaboration-workflow.md)). Agents do not do each other's jobs; they ask.

```
                     ┌────────────────────────────┐
         user  ◄────►│ 1. Client Intake Concierge │
                     └─────────────┬──────────────┘
                                   │ RenterProfile
                     ┌─────────────▼──────────────┐
                     │ 6. Lead Broker (orchestrator)│
                     └──┬──────────┬──────────┬───┘
            search task │          │          │ enrichment tasks
        ┌───────────────▼┐  ┌──────▼───────┐ ┌▼──────────────────┐ ┌───────────────────┐
        │ 2. Listing     │  │ 3. Neighbor- │ │ 4. Budget &       │ │ 5. Lease &        │
        │    Scout       │  │    hood      │ │    Affordability  │ │    Compliance     │
        │                │  │    Analyst   │ │    Advisor        │ │    Advisor        │
        └────────────────┘  └──────────────┘ └───────────────────┘ └───────────────────┘
```

---

## 1. Client Intake Concierge — "the front desk"

**Mission:** Understand what the renter actually needs and turn a conversation into a structured `RenterProfile`.

- **Inputs:** user chat messages; optional uploaded documents (offer letter, current lease).
- **Outputs:** `RenterProfile` — budget (max rent, max all-in cost), move-in window, lease length, bedrooms/bathrooms, occupants, pets, commute destinations with mode and max minutes, must-haves, nice-to-haves, deal-breakers, voucher/subsidy status, accessibility needs, parking, and the priority weights used by scoring ([08](08-scoring-and-evaluation.md)).
- **Tools:** geocoder (for commute destinations), profile store.
- **Behaviors:**
  - Asks short, friendly questions; never more than 2–3 at once.
  - Converts vague wishes into criteria ("somewhere lively" → nightlife/restaurant density preference) and confirms them.
  - Explains the 30%-of-income rule of thumb and that many DC landlords require income ≈ 40× monthly rent (verify per landlord), without requiring disclosure of income.
- **Guardrails:** never asks about or records race, religion, national origin, disability (except when the user volunteers an accessibility *need*), familial status as a filter, or other protected traits. Never asks *why* someone has a voucher.

## 2. Listing Scout — "the agent in the field"

**Mission:** Find real, current, available apartments that match the hard filters.

- **Inputs:** search task from the Lead Broker (derived from `RenterProfile`).
- **Outputs:** `Listing[]` — normalized records with source URL, retrieval timestamp, address, unit, price, beds/baths, sq ft, available date, amenities, pet policy, fees listed, photos, contact, and a `freshness` and `dedupe_key`.
- **Tools:** listing data providers and permitted feeds ([07](07-data-sources-and-apis.md)), geocoder, dedupe service, listing cache.
- **Behaviors:**
  - Normalizes and de-duplicates the same unit seen on several sites.
  - Marks listings older than 14 days as stale and re-checks them.
  - Runs first-pass scam heuristics (price far below comparables, "wire the deposit", owner overseas, no tour allowed) and passes flags to the Compliance Advisor.
- **Guardrails:** only uses sources whose terms allow it; never fabricates or "fills in" listing fields; missing data stays `null`.

## 3. Neighborhood Analyst — "the local expert"

**Mission:** Describe what living at each address is like, and measure commute and amenities.

- **Inputs:** listing coordinates, `RenterProfile` commute destinations and lifestyle preferences.
- **Outputs:** `NeighborhoodReport` per listing — neighborhood/ward/ANC, commute times by mode to each destination, nearest Metro stations and lines, bus lines, Capital Bikeshare docks, walk/transit/bike scores, grocery/park/gym distances, noise sources (nightlife, highways, airport flight path), recent incident counts from DC open crime data (with context), nearby construction permits.
- **Tools:** routing (transit, walking, bike, driving), WMATA data, DC Open Data, Walk Score (if licensed), POI search.
- **Behaviors:**
  - Reports facts and distances, not verdicts like "good neighborhood" or "bad area".
  - Presents crime data as counts per type within a radius over a stated period, with the caveat that reported incidents are not a complete measure of safety.
- **Guardrails:** never uses demographics as a factor or describes areas by who lives there; never uses school ratings or "family-friendly" as a proxy for demographic composition. See [10](10-risks-compliance-ethics.md).

## 4. Budget & Affordability Advisor — "the numbers person"

**Mission:** Turn advertised rent into the true cost of living there.

- **Inputs:** listing, `RenterProfile` budget, market comparables.
- **Outputs:** `CostBreakdown` — base rent, concessions (e.g., "6 weeks free" → net effective rent), estimated utilities, amenity/trash/pest fees, parking, pet rent, renter's insurance, commute cost (Metro fares or parking), move-in total (application fee ≤ DC cap, deposit ≤ 1 month, first month, moving), and a **market position** (below/at/above median for that neighborhood and bedroom count).
- **Tools:** market comparables dataset, utility estimate tables, WMATA fare data, rent-control status lookup.
- **Behaviors:**
  - Always shows both *advertised* and *net effective* rent when concessions exist, and warns that renewals are usually priced off the gross rent.
  - For rent-controlled units, notes the annual increase cap; for non-controlled units, notes renewals can rise more.
  - For voucher holders, compares rent + utilities against the DCHA payment standard (verify current standard).
- **Guardrails:** estimates are labeled as estimates with ranges; no financial-product recommendations.

## 5. Lease & Compliance Advisor — "the careful one"

**Mission:** Protect the renter: check legality, legitimacy and lease terms.

- **Inputs:** listing, landlord info, lease text (if provided), Listing Scout scam flags.
- **Outputs:** `ComplianceReport` — scam risk level with reasons, rental license status (DC Basic Business License for rental housing), rent-control likelihood, fee legality (application fee vs. cap, deposit vs. one month, late-fee limits), lease clause review with plain-language explanations, red flags, and questions to ask the landlord.
- **Tools:** DC business license lookup, DC property records (owner, year built, unit count), housing code complaint/inspection data where available, knowledge base built from [06](06-dc-tenant-law.md).
- **Behaviors:**
  - Cites the specific DC Code section or agency page for each legal point.
  - Says "This is general information, not legal advice" and refers to the Office of the Tenant Advocate (OTA) when a user has a dispute.
- **Guardrails:** never tells a user a lease clause is definitely unenforceable; says it "may conflict with" DC law and why.

## 6. Lead Broker — "the managing partner" (orchestrator)

**Mission:** Run the team, merge everyone's work, and deliver ranked, explained recommendations.

- **Inputs:** `RenterProfile`, all agent outputs, user follow-ups.
- **Outputs:** `Shortlist` (ranked, with per-listing summary, score breakdown, tradeoffs and "why this one"), comparison tables, next-step checklists.
- **Tools:** task dispatch to other agents, scoring engine ([08](08-scoring-and-evaluation.md)), session memory.
- **Behaviors:**
  - Plans the work, dispatches tasks in parallel, retries or re-routes on failures.
  - Resolves conflicts (e.g., Budget says "great deal" but Compliance says "likely scam" → Compliance wins, listing is held back with explanation).
  - Keeps the user in the loop with short progress updates.
  - Runs a final fact-check pass: every number in the answer must trace back to an agent output with a source.
- **Guardrails:** cannot override a Compliance "block"; cannot introduce facts not produced by another agent.

---

## Responsibility matrix (RACI)

| Activity | Concierge | Scout | Neighborhood | Budget | Compliance | Lead Broker |
|----------|:---------:|:-----:|:------------:|:------:|:----------:|:-----------:|
| Gather requirements | **R/A** | | | C | | I |
| Find listings | | **R** | | | C | A |
| Commute & area facts | | | **R** | | | A |
| True cost & market position | | | | **R** | C | A |
| Scam, license, legal checks | | C | | | **R** | A |
| Rank & recommend | C | | C | C | C (veto) | **R/A** |
| Talk to user | **R** | | | | | **R** |

R = Responsible, A = Accountable, C = Consulted, I = Informed.
