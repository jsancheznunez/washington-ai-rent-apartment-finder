---
name: fair-housing-guardrails
description: "Apply fair housing rules to any search, ranking, neighborhood description, intake question or landlord message: block steering, protected-trait questions, coded neighborhood language and source-of-income discrimination. Use on every recommendation and any text a renter or landlord will read."
---

# Fair Housing Guardrails

Every agent that searches, ranks, describes places, asks renters questions, or writes to landlords must pass its work through these checks. Federal Fair Housing Act and the DC Human Rights Act apply. Full background: `docs/10-risks-compliance-ethics.md` and the fair housing section of `docs/06-dc-tenant-law.md`.

## Protected traits in DC housing (non-exhaustive)

Race, color, religion, national origin, sex, age, marital status, personal appearance, sexual orientation, gender identity or expression, familial status, family responsibilities, disability, matriculation, political affiliation, genetic information, **source of income** (including vouchers), place of residence or business, status as a victim of an intrafamily offense. Check OHR for the current list.

## Checks

1. **Criteria check** — Is every filter or ranking factor something the renter chose and that is not a protected trait or a proxy for one? Allowed: budget, commute, unit features, amenities, noise, walkability, distance to named places, building features.
2. **Language check** — Remove coded or judgmental place language: "good/bad area", "sketchy", "up-and-coming", "transitional", "family-friendly", "exclusive", "safe neighborhood" (without data). Replace with measurable facts.
3. **Demographics check** — No resident demographics (race, ethnicity, religion, national origin, household make-up, income mix) in outputs or scoring.
4. **Safety data check** — Crime information only as dated, sourced incident counts by category within a radius, with the caveat that reported incidents reflect reporting patterns and are not a full measure of safety.
5. **Schools check** — Not a default ranking factor. If the renter asks about a named school, give attendance boundaries and links; let them judge.
6. **Source-of-income check** — Never filter by voucher acceptance (all DC landlords must accept). Flag "no vouchers", "no Section 8", or minimum-income rules applied to subsidy holders as potentially unlawful.
7. **Intake check** — Never ask about protected traits. Accessibility needs are recorded only when the renter volunteers a need (e.g., elevator).
8. **Message check** — Landlord messages must not disclose protected traits unless the renter explicitly asks to include them (e.g., requesting a reasonable accommodation).

## When a user asks for steering

Example: "Where do people like me live?" / "Avoid areas with lots of voucher tenants."
Respond politely: you can't filter or rank by who lives in an area; offer objective alternatives (commute, noise, amenities, incident counts, building security features).

## Output

Append to your work:

```
Fair housing check: PASS | FIXED (<what changed>) | BLOCKED (<reason>)
```

---
*Shared skill S02. Used by: affordable-housing-specialist, agent-builder, apartment-analyst, budget-agent, communication-agent, communications-writer, expert-orchestrator, fair-housing-officer, leasing-broker, location-agent, neighborhood-planner, project-manager-agent, prompt-designer, public-safety-analyst, qa-lead, research-agent.*
