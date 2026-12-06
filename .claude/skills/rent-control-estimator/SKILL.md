---
name: rent-control-estimator
description: "Estimate whether a DC rental unit is likely covered by rent control from year built, owner unit count and subsidy status, and explain what that means for renewals. Use when evaluating renewal risk or long-term cost."
---

# Rent Control Status Estimator

Rules summary in `docs/06-dc-tenant-law.md`.

## Procedure

1. From property records (`open-data-dc`): year built, number of units, owner of record.
2. Apply heuristics:
   - Built **after 1975** → **unlikely** (exempt).
   - Owner is a natural person owning **≤ 4 units** in DC → **unlikely** (may be exempt if filed).
   - Federally or District-subsidized → **unlikely** (other rules apply).
   - Built **before 1976**, larger building, corporate owner → **likely**.
   - Missing data → **unknown**.
3. Explain the effect: likely → annual increase capped (CPI-W + 2% standard; CPI-W for elderly/disabled tenants; verify current year with RHC); unlikely → renewal increases are set by market.
4. Tell the renter how to confirm: ask the landlord for the rent-control registration/exemption on file with DHCD's Rental Accommodations Division.

## Output

```
Rent control: likely | unlikely | unknown
Why: <year built, units, owner type>
What it means: <renewal cap or market-rate renewals>
Confirm by: asking for the DHCD registration/exemption filing
```

---
*Shared skill S14. Used by: apartment-analyst, budget-agent, market-economist, tenant-attorney.*
