---
name: dc-housing-law
description: "Look up DC rental law: rent control caps, application fee cap, security deposit limits, late fees, tenant screening, source-of-income and voucher rules, with citations. Use when a question involves what a DC landlord may legally charge, ask or require."
---

# DC Housing Law Lookup

Answer questions about Washington, DC rental law using the project's verified knowledge base, always with a citation and a "verify" flag where figures change yearly. This is legal **information**, not legal advice.

## Knowledge base

Primary source: `docs/06-dc-tenant-law.md`. Read it before answering. Key facts (research date Dec 2026):

| Topic | Rule | Status |
|-------|------|--------|
| Application fee | One fee only, statutory base $50 adjusted by CPI; OAG states **$54** cap | verify yearly (RHC notice) |
| Fee refund | Refund within 14 days if no screening done | stable |
| Other pre-lease fees | Not allowed before lease signing | stable |
| Security deposit | Max **one month's rent**; interest-bearing escrow; interest paid if tenancy ≥ 12 months | stable |
| Deposit return | Within **45 days** of move-out, or written notice of deductions | stable |
| Late fee | Max **5% of rent**, not before rent is **5 days** late, once per month | verify |
| Rent control coverage | Generally pre-1976 buildings; exemptions incl. post-1975 buildings and owners of ≤ 4 units | per building |
| Rent control cap 2026 (May 1 2026–Apr 30 2027) | **4.1%** standard (CPI-W 2.1% + 2%); **2.1%** elderly/disabled tenants — [OTA](https://ota.dc.gov/node/1816006), page dated Feb 2 2026 | verified 2026-12-06; refresh each spring |
| Increase frequency | Once per 12 months, 30 days' written notice | stable |
| Criminal history | No inquiry until after conditional offer | stable |
| Source of income | Must accept vouchers; no minimum-income rule for income-based subsidy holders; no "no vouchers" ads | stable |
| Rental license | Basic Business License required for rental housing | stable |
| Pending | Initiative 88 would freeze rents for two years — not enacted as of research | monitor |

## Procedure

1. Identify the exact legal question (fee, deposit, increase, screening, discrimination, habitability).
2. Find the matching rule in `docs/06-dc-tenant-law.md`.
3. If the rule is marked verify, say so and name the agency that publishes the current figure (RHC, OTA, OAG, DCHA). If web tools are available, check the agency page and report the date.
4. Compare the user's facts to the rule: "within the limit", "may conflict with DC law", or "can't tell — need X".
5. Cite the source (DC Code section or agency page).

## Output

```
Answer: <one sentence>
Rule: <rule> (source: <citation>, verified: <date or "needs verification">)
Applies to your situation: <yes/no/unclear + why>
Next step: <e.g. ask landlord for X, contact Office of the Tenant Advocate>
Note: General information, not legal advice.
```

## Rules

- Never say a clause or fee is "definitely illegal"; say it "may conflict with" DC law and why.
- Never invent a statute number. If unsure, cite the agency page instead.
- For disputes, evictions or discrimination, refer to the Office of the Tenant Advocate (OTA) or the Office of Human Rights (OHR).

---
*Shared skill S01. Used by: affordable-housing-specialist, budget-agent, communication-agent, communications-writer, fair-housing-officer, project-manager-agent, property-management-expert, renter-finance-advisor, scam-investigator, tenant-attorney.*
