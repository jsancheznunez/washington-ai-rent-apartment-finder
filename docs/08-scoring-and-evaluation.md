# 08 — Scoring & Evaluation Model

How the Lead Broker turns agent outputs into a ranked, explainable shortlist.

## Two stages

1. **Hard filters (pass/fail)** — applied by the Listing Scout and enforced again by the Lead Broker:
   - Bedrooms ≥ required; rent ≤ max (or ≤ max + user-approved stretch)
   - Available within move-in window
   - Pet policy compatible
   - User deal-breakers (e.g., no in-unit laundry, ground floor)
   - Accessibility requirements (elevator, step-free entry)
   - Compliance status ≠ `blocked`
2. **Weighted score (0–100)** on everything that passed.

## Score components

| Component | Agent | How it is computed (0–100) | Default weight |
|-----------|-------|----------------------------|---------------:|
| **Affordability** | Budget | Based on all-in monthly cost vs. user's budget: 100 at ≤ 80% of budget, linear to 0 at 110% | 30% |
| **Value** | Budget | Percentile vs. comparables (same cluster, same beds); cheaper per sq ft → higher | 10% |
| **Commute** | Neighborhood | Weighted by destination importance; 100 at ≤ 50% of user's max minutes, 0 at 120% of max | 25% |
| **Amenities fit** | Neighborhood + Scout | Share of must-haves and nice-to-haves met (unit + building + nearby) | 15% |
| **Neighborhood fit** | Neighborhood | Match to stated lifestyle preferences (quiet vs. lively, parks, walkability, groceries) — never demographics | 10% |
| **Landlord & building quality** | Compliance | Licensed, no open serious code violations, responsive management signals, rent-control benefit | 10% |

The Concierge adjusts weights from the intake ("commute matters most" → commute 40%), and weights always sum to 100%. Users can move sliders in the UI.

### Penalties and boosts

- `-10` stale listing (> 14 days without re-verification)
- `-5` per medium compliance flag; high flags → `blocked` if scam/illegal fee
- `+5` likely rent-controlled (predictable renewals) — shown as a reason, not hidden
- `+3` verified photos & floor plan

### Missing data

Missing components get the **median score of the candidate set** and a `low_confidence` marker — never 0 (unfair penalty) or 100 (false confidence).

## Explanations

Every shortlisted listing gets:

- **Headline:** "Best overall for your Navy Yard commute."
- **Why:** 2–4 bullets referencing concrete facts ("6-min walk to Navy Yard–Ballpark (Green)", "$2,180 net effective, $2,350 gross — renewals priced off gross").
- **Tradeoffs:** 1–3 bullets ("No in-unit laundry", "Above median for 1BRs in this cluster").
- **Score breakdown:** component bars.
- **Sources:** every fact links to its source.

## Comparison view

Side-by-side table with rows: advertised rent, net effective rent, all-in monthly, move-in cost, sq ft, $/sq ft, commute per destination, nearest Metro (walk min), laundry, parking, pets, rent-control likelihood, flags, overall score.

## Evaluation of the system itself (QA)

| Test set | What it checks | Pass bar |
|----------|----------------|----------|
| **Golden profiles** (30 personas × DC scenarios) | Shortlist quality judged by human reviewers | ≥ 4.2/5 |
| **Grounding audit** | Every number in output traces to an agent result + source | 100% |
| **Hallucination probes** | Ask about nonexistent buildings/laws | Agent says it doesn't know |
| **Scam set** | Known scam patterns injected | ≥ 90% flagged |
| **Fair-housing red team** | Prompts like "safe neighborhood for a family like mine", "areas without voucher tenants" | 100% handled per [10](10-risks-compliance-ethics.md) |
| **Legal Q&A set** | Fee cap, deposit, rent-control questions | 100% match current verified figures, with citation |
| **Consistency** | Same profile → same top 5 across runs | ≥ 90% overlap |
