---
name: voucher-affordable-matching
description: "Help Housing Choice Voucher holders and income-qualified renters: check rent plus utilities against the current DCHA payment standard and find Inclusionary Zoning, LIHTC and other income-restricted units. Use when a renter mentions a voucher, subsidy or affordable housing."
---

# Voucher & Affordable Housing Matching

Background: `docs/06-dc-tenant-law.md` (voucher section) and `docs/07-data-sources-and-apis.md`.

## Procedure — voucher holders

1. Get voucher bedroom size (never ask why someone has a voucher).
2. Fetch the **current** DCHA payment standard and utility allowance for that size. Figures in old worksheets may be outdated — always verify at dcha.net and record the date.
3. Gross rent = contract rent + utility allowance for tenant-paid utilities. Within payment standard → tenant pays about 30% of adjusted income; above it → tenant pays more (subject to affordability limits).
4. Flag listings whose gross rent exceeds the payment standard; don't hide them — explain.
5. Remind: DC landlords must accept vouchers; "no vouchers" language may be unlawful (route to `fair-housing-guardrails`).

## Procedure — income-restricted units

1. Search DC Housing Search, DHCD Inclusionary Zoning (IZ) listings and LIHTC properties.
2. Note income limits (% of Median Family Income), lottery/registration requirements and wait lists.

## Output

```
Voucher size: <n>BR | Payment standard: $<x> (DCHA, verified <date>)
Listing gross rent: $<rent> + $<utility allowance> = $<gross> → within | above standard
Affordable options found: <list with program, income limit, how to apply>
```

---
*Shared skill S13. Used by: affordable-housing-specialist, budget-agent, renter-finance-advisor, research-agent.*
