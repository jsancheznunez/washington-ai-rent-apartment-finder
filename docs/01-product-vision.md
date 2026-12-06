# 01 — Product Vision

## One-line pitch

An AI-powered apartment finder for Washington, DC that works like a small real estate company: six AI employees with distinct jobs collaborate to help a renter find, compare and evaluate apartments, and explain every recommendation.

## The problem

Renting in DC is expensive and complicated:

- **High cost.** Average rent in DC sits around $2,500/month across all unit types, about 30% above the US average (Trulia, May 2026). One-bedrooms in the most expensive areas (West End, Foggy Bottom, Penn Quarter) run well above $2,500. See [04](04-dc-rental-market.md).
- **Fragmented data.** Listings are spread across Zillow, Apartments.com, Craigslist, Facebook groups and property websites. Crime, transit, permits and school data live in separate government portals.
- **Hidden costs.** Utilities, amenity fees, parking, pet rent, renter's insurance and move-in fees change the real monthly cost.
- **Complex rules.** DC has rent control for many older buildings, capped application fees, deposit limits, source-of-income protections and strong tenant rights that most renters do not know. See [06](06-dc-tenant-law.md).
- **Scams.** Fake listings and deposit fraud are common in high-demand markets.
- **Commute tradeoffs.** Metro access shapes daily life and cost; a $200 cheaper unit can cost an hour a day.

## Target users

| Persona | Needs |
|---------|-------|
| **Relocating professional** (federal worker, contractor, new hire) | Fast shortlist near a specific office, commute clarity, neighborhood orientation from afar |
| **Student / intern** (Georgetown, GWU, Howard, AU, Catholic, Gallaudet; summer interns on the Hill) | Budget focus, roommates, short or summer leases, Metro access |
| **Budget-constrained renter** | Lowest total cost, rent-controlled or income-restricted (IZ) units, voucher acceptance |
| **Housing Choice Voucher holder** | Units within the DCHA payment standard and landlords that legally must accept vouchers |
| **Family** | Space, schools, parks, safety, laundry, parking |
| **Current DC renter moving within the city** | Comparing their current lease to alternatives, knowing their rights on renewal |

## Goals

1. **Find:** surface real, current listings that match the renter's hard requirements.
2. **Compare:** put options side-by-side on true monthly cost, commute, neighborhood fit and building quality.
3. **Evaluate:** flag legal issues, scam signs, and lease red flags before the renter pays anything.
4. **Explain:** every score and recommendation has a plain-language reason and cited sources.

## Non-goals (v1)

- Acting as a licensed real estate broker, or negotiating on the renter's behalf.
- Holding money, processing applications or payments.
- Giving legal advice (we give legal *information* and refer out).
- Buying/for-sale homes. Rentals only.
- Coverage outside DC proper (Arlington, Alexandria, Montgomery and Prince George's counties are a later phase; their laws differ).

## Core user journey

1. **Intake conversation** — budget, move-in date, bedrooms, commute destinations, must-haves, deal-breakers, pets, voucher status.
2. **Search** — the Listing Scout pulls candidate listings.
3. **Enrichment** — Neighborhood Analyst, Budget Advisor and Compliance Advisor each annotate every candidate.
4. **Shortlist** — the Lead Broker ranks the top 5–10 with reasons.
5. **Compare** — side-by-side table; user asks follow-up questions ("which is quietest?", "what if I bike?").
6. **Evaluate one** — deep dive: lease review, total move-in cost, questions to ask on the tour, scam checks.
7. **Next steps** — tour checklist, application document checklist, saved searches and alerts.

## Success metrics

| Metric | Target (v1) |
|--------|-------------|
| Time from first message to a usable shortlist | < 5 minutes |
| Share of recommendations with every fact cited | 100% |
| Hallucinated listings or addresses in QA sample | 0 |
| User-rated usefulness of shortlist (1–5) | ≥ 4.2 |
| Scam listings flagged before user contact (QA set) | ≥ 90% |
| Fair-housing QA test pass rate | 100% |
