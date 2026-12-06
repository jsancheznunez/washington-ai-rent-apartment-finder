# Research & Design Docs — DC AI Apartment Finder

These docs are the shared context for the team of six AI agents (the "synthetic employees") that will build and run the Washington, DC AI Apartment Finder. Each agent should read this index, then the files listed for its role.

> **Research date:** December 2026. Prices, legal caps and API terms change often. Any figure marked **(verify)** must be checked against its primary source before it reaches a user.

## Index

| # | Document | What it covers | Primary readers |
|---|----------|----------------|-----------------|
| 01 | [Product Vision](01-product-vision.md) | Problem, users, goals, scope, success metrics | Everyone |
| 02 | [The Team of Six](02-team-of-six.md) | Each AI employee's role, inputs, outputs, tools and guardrails | Everyone |
| 03 | [Collaboration Workflow](03-collaboration-workflow.md) | How the six hand work to each other, message contracts, escalation | Everyone, esp. Lead Broker |
| 04 | [DC Rental Market](04-dc-rental-market.md) | Citywide rent levels, trends, seasonality, building types | Market Analyst, Budget Advisor |
| 05 | [DC Neighborhoods](05-dc-neighborhoods.md) | Neighborhood profiles, Metro access, price tiers, tradeoffs | Neighborhood Analyst, Listing Scout |
| 06 | [DC Tenant Law & Renter Protections](06-dc-tenant-law.md) | Rent control, fees, deposits, screening, fair housing, vouchers | Lease & Compliance Advisor |
| 07 | [Data Sources & APIs](07-data-sources-and-apis.md) | Listings, open data, transit, walkability, geodata, access terms | Listing Scout, engineers |
| 08 | [Scoring & Evaluation Model](08-scoring-and-evaluation.md) | How apartments are scored, compared and explained | Lead Broker, all analysts |
| 09 | [System Architecture](09-architecture.md) | Agent orchestration, data model, storage, tech stack | Engineers |
| 10 | [Risks, Compliance & Ethics](10-risks-compliance-ethics.md) | Fair housing in AI, scams, privacy, hallucination control | Everyone |
| 11 | [Glossary](11-glossary.md) | DC housing and product terms | Everyone |
| — | [Agent Brains & Personalities](agent-brains.md) | Model choice, first name, voice and working style for all 29 agents; knowledge folders | Consultant, engineers |
| — | [Expert Roster](expert-roster.md) | 21 advisor roles, one-line job descriptions, and 26 shared skills mapped to advisors and the six product employees | Consultant, everyone |

## Reading paths by role

- **Lead Broker (orchestrator):** 01 → 02 → 03 → 08 → 10
- **Client Intake Concierge:** 01 → 02 → 03 → 10 → 06 (fair-housing section)
- **Listing Scout:** 02 → 07 → 05 → 10 (scam section)
- **Neighborhood Analyst:** 05 → 07 → 08 → 10 (fair-housing section)
- **Budget & Affordability Advisor:** 04 → 06 (fees, deposits) → 08
- **Lease & Compliance Advisor:** 06 → 10 → 08
- **Engineers:** 09 → 07 → 03 → 08

## Ground rules for every agent

1. Never invent a listing, price, address, law or statistic. Every factual claim carries a source and a retrieval date.
2. Never steer users toward or away from neighborhoods using protected traits (race, religion, national origin, familial status, source of income, etc.). See [10](10-risks-compliance-ethics.md).
3. Legal information is not legal advice. Point users to the DC Office of the Tenant Advocate for individual situations.
4. Ask the user before acting outside the app (contacting landlords, submitting applications, paying fees).
