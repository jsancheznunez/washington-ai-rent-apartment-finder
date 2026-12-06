# 03 — Collaboration Workflow

How the six agents work together on a request. The Lead Broker owns the flow; other agents communicate through structured messages, never free-form chat with each other.

## Main pipeline

```
User ──► Concierge ──► RenterProfile ──► Lead Broker
                                             │
                                  SearchTask ▼
                                        Listing Scout ──► Listing[] (+ scam flags)
                                             │
              ┌──────────────────────────────┼──────────────────────────────┐
              ▼ (parallel, per listing)      ▼                              ▼
     Neighborhood Analyst            Budget Advisor                Compliance Advisor
      NeighborhoodReport              CostBreakdown                 ComplianceReport
              └──────────────────────────────┼──────────────────────────────┘
                                             ▼
                                Lead Broker: score, rank, fact-check
                                             ▼
                                     Shortlist ──► User
```

### Phases

1. **Intake** (Concierge ↔ user). Ends when required fields are filled: max budget, move-in window, bedrooms, at least one commute destination or "no commute", pets, deal-breakers. Concierge confirms a summary with the user.
2. **Plan** (Lead Broker). Converts the profile into a `SearchTask` with hard filters and a candidate budget of ~50 listings.
3. **Search** (Scout). Returns de-duplicated listings. If fewer than 10 match, Scout proposes relaxations (e.g., +$150 budget, adjacent neighborhoods, 1 week later move-in) and the Lead Broker asks the user.
4. **Enrich** (Neighborhood, Budget, Compliance in parallel). Each agent annotates every candidate. Compliance runs first-pass checks quickly so obvious scams are dropped before expensive enrichment.
5. **Rank** (Lead Broker). Applies the scoring model ([08](08-scoring-and-evaluation.md)), keeps top 5–10, writes explanations.
6. **Converse** (Lead Broker + Concierge). Follow-up questions are routed to the right specialist ("Is the deposit legal?" → Compliance).
7. **Monitor** (Scout). Saved searches re-run daily; new matches go through steps 4–5 and notify the user.

## Message contract

Every inter-agent message uses one envelope:

```json
{
  "task_id": "uuid",
  "from": "lead_broker",
  "to": "budget_advisor",
  "type": "enrich_listing",
  "payload": { "listing_id": "…", "profile_id": "…" },
  "deadline_ms": 15000
}
```

Every response:

```json
{
  "task_id": "uuid",
  "from": "budget_advisor",
  "status": "ok | partial | failed | blocked",
  "result": { "…": "…" },
  "sources": [ { "url": "…", "retrieved_at": "2026-12-06T18:00:00Z", "label": "…" } ],
  "confidence": 0.0,
  "notes_for_user": ["plain-language caveats"],
  "flags": [ { "code": "FEE_OVER_CAP", "severity": "high", "detail": "…" } ]
}
```

Rules:
- `sources` is required whenever `result` contains a fact from outside the system.
- `status: blocked` is reserved for the Compliance Advisor and removes a listing from recommendations.
- Unknown values are `null`, never guessed.

## Conflict resolution

| Conflict | Resolution |
|----------|------------|
| Compliance flags high scam risk | Listing removed from shortlist; user can see it in "held back" with reasons |
| Price differs across sources | Use most recent; show both if within 7 days of each other |
| Commute estimate disagrees with listing ("5 min to Metro") | Use measured routing; mention discrepancy |
| Budget says over budget, user wants to see it anyway | Show with a clear over-budget label |
| Agent times out | Lead Broker shows result with that section marked "not yet available" and retries once |

## Escalation to the human user

The Lead Broker must ask the user before:
- Relaxing any hard requirement.
- Contacting a landlord or property manager (future feature).
- Sharing any of the user's information outside the app.

## Example: "1BR under $2,300 near Navy Yard, with a cat"

1. Concierge confirms: 1BR, ≤$2,300 rent, all-in ≤ $2,600, move-in Feb 1, office at Navy Yard, ≤ 30 min transit, cat.
2. Scout returns 34 listings; drops 9 with no-cat policy.
3. Neighborhood: Navy Yard, Capitol Riverfront, SW Waterfront, Capitol Hill, Anacostia units all within 30 min; computes walk times to Navy Yard–Ballpark station.
4. Budget: notes many Navy Yard luxury buildings advertise concessions; computes net effective vs. gross rent and pet rent.
5. Compliance: flags one listing asking for a $150 application fee (over the DC cap) and one with "landlord abroad, send deposit by Zelle".
6. Lead Broker: ranks top 7, explains tradeoffs ("#2 is $180 cheaper but 12 minutes longer and has no in-unit laundry").
