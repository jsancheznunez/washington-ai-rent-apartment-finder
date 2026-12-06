---
name: true-cost-calculator
description: "Compute the real cost of a DC apartment: net effective rent after concessions, estimated utilities, monthly fees, parking, pet rent, insurance, commute, and total move-in cost. Use whenever rent or affordability is compared."
---

# True Cost Calculator

## Formulas

- **Net effective rent** = (gross monthly rent × lease months − concession value) ÷ lease months.
  Example: $2,400 × 12 with 6 weeks free ($2,400 × 1.5 = $3,600) → (28,800 − 3,600) ÷ 12 = **$2,100**.
- **All-in monthly** = gross rent (renewals price off gross) + utilities estimate + amenity/trash/pest fees + parking + pet rent + renter's insurance + commute cost.
- **Move-in total** = application fee (≤ DC cap, see `dc-housing-law`) + security deposit (≤ 1 month) + first month (pro-rated if applicable) + pet deposit/fee + moving estimate.
- **Affordability** = all-in monthly ÷ gross monthly income (rule of thumb ≤ 30%). Many managers require income ≈ 40× monthly rent or a guarantor — practice varies; never applies to income-based subsidy holders (source-of-income law).

## Utilities estimate

Use ranges, not a single number, by unit size and what's included (heat/water often included in older buildings; RUBS or separate electric common in new buildings). Sources: Pepco, Washington Gas, DC Water rate schedules. Label as estimate.

## Output

| Item | Monthly | One-time | Source / note |
|---|---|---|---|
| Gross rent | | | |
| Concession effect | | | |
| Utilities (est. range) | | | |
| Fees | | | |
| Parking / pet | | | |
| Insurance (est.) | | | |
| Commute | | | |
| **All-in monthly** | | | |
| **Move-in total** | | | |

## Rules

- Always show both advertised (gross) and net effective rent when concessions exist, and warn that renewals usually use gross.
- Flag fees over legal limits to `dc-housing-law` / `lease-fee-review`.

---
*Shared skill S12. Used by: budget-agent, market-economist, property-management-expert, renter-finance-advisor.*
