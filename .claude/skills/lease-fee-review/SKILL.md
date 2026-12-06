---
name: lease-fee-review
description: "Read listing terms or a lease and flag fees or clauses that may conflict with DC law or are unusual: application fee over cap, deposit over one month, late fees, waivers of rights, automatic renewals, maintenance shifting. Use when a renter shares a lease, application or fee list."
---

# Lease & Fee Review

Use with `dc-housing-law`. Red-flag codes come from `docs/06-dc-tenant-law.md`.

## Checklist

| Code | Check | Severity |
|---|---|---|
| FEE_OVER_CAP | Application fee above current cap, or more than one pre-lease fee | High |
| DEPOSIT_OVER_LIMIT | Deposit > one month's rent | High |
| SOI_DISCRIMINATION | "No vouchers" or minimum income applied to subsidy holders | High |
| NO_RENTAL_LICENSE | No Basic Business License found | Medium |
| CRIMINAL_Q_EARLY | Criminal history asked before conditional offer | Medium |
| LATE_FEE_EXCESSIVE | Late fee > 5% or charged before 5 days late | Medium |
| WAIVER_OF_RIGHTS | Clause waiving repairs, notice, court process or statutory rights | Medium |
| RENT_CONTROL_UNCLEAR | Pre-1976 building with no exemption info | Info |

Also note (not necessarily illegal, but important): renewal terms, early termination fee, utilities responsibility (RUBS), maintenance responsibilities, entry notice, subletting, pet terms, parking terms, concession clawback on early termination.

## Output

For each issue:

```
[<SEVERITY>] <CODE> — "<quoted clause or fee>"
Why it matters: <plain language>
DC rule: <rule + citation, or "not a legal issue, just important">
Ask the landlord: <question>
```

End with: "General information, not legal advice. For help, contact the DC Office of the Tenant Advocate."

## Rules

- Say "may conflict with DC law", never "is illegal".
- Quote the exact text you're flagging.

---
*Shared skill S16. Used by: budget-agent, communication-agent, property-management-expert, scam-investigator, tenant-attorney.*
