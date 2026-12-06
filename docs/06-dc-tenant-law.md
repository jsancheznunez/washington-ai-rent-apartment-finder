# 06 — DC Tenant Law & Renter Protections

Knowledge base for the Lease & Compliance Advisor (and the Budget Advisor for fees). **This is general information, not legal advice. Figures that are adjusted annually are marked (verify) and must be refreshed from the agency source before use.** When a user has a dispute, refer them to the **DC Office of the Tenant Advocate (OTA)**.

## Key agencies

| Agency | Role |
|--------|------|
| Office of the Tenant Advocate (OTA) | Free help for tenants; publishes rent-control notices and guides |
| Rental Housing Commission (RHC) | Sets annual rent-control increase and application fee cap; rulemaking |
| Department of Housing and Community Development (DHCD) — Rental Accommodations Division | Rent-control registration, exemptions, TOPA filings |
| Department of Buildings (DOB) | Housing code inspections and enforcement, permits |
| Department of Licensing and Consumer Protection (DLCP) | Basic Business Licenses (rental housing licenses) |
| Office of Human Rights (OHR) | Fair housing and source-of-income enforcement |
| Office of the Attorney General (OAG) | Consumer protection, enforcement against unlawful landlord practices |
| DC Housing Authority (DCHA) | Housing Choice Vouchers, public housing, payment standards |

## Rent control (Rental Housing Act of 1985)

- **Coverage:** Generally applies to rental units in buildings built before 1976. Common exemptions include buildings built after 1975, units owned by a natural person who owns 4 or fewer units in DC, and federally or District-subsidized units. Exemptions must be claimed by filing with DHCD (verify per building).
- **Annual increase cap:** Set by the RHC from the regional CPI-W. The standard cap is CPI-W + 2%, with an overall ceiling (historically 10%); for elderly tenants and tenants with disabilities the cap is CPI-W alone (and lower ceiling).
- **Rent control year 2026 (May 1, 2026 – Apr 30, 2027):** maximum increase **4.1%** for standard tenants (CPI-W 2.1% + 2%) and **2.1%** for elderly tenants and tenants with disabilities (the lowest of CPI-W 2.1%, Social Security COLA 2.8%, or 5%). Source: [OTA, page dated Feb 2, 2026](https://ota.dc.gov/node/1816006); verified Dec 6, 2026. The RHC's own 2026 notice was not found — re-check each spring when the new year's figure is published. (An earlier 4.8% figure found during research was stale.)
- **Frequency:** At most one increase per 12 months; written notice at least 30 days in advance.
- **Pending ballot initiative:** A proposed initiative (I-88) would freeze rents for two years; not enacted as of this research — monitor.
- **App behavior:** The Compliance Advisor estimates rent-control likelihood from year built + owner unit count (property records), labels it "likely / unlikely / unknown", and tells the user to confirm with the landlord's registration on file with DHCD.

## Application and screening

- **One application fee only**, capped by statute (base $50, adjusted annually by CPI). OAG currently states the cap is **$54** (verify with RHC's latest notice). No other fees may be charged before the lease is signed.
- Fee must be refunded within 14 days if no screening is performed.
- Landlord must disclose screening criteria and the fee amount before collecting it.
- **Criminal history** (Fair Criminal Record Screening for Housing Act): landlords may not ask about criminal history until after a conditional offer, and may then consider only certain convictions within a limited look-back period.
- **Eviction history** and screening limits were expanded by the Eviction Record Sealing Authority and Fairness in Renting Amendment Act of 2022 (DC Law 24-115): limits on considering older eviction filings, sealed records, and certain credit-related criteria; RHC adopted further screening rules in 2025 (verify specifics).
- **Source of income:** Landlords may not refuse vouchers or other assistance, may not apply minimum-income requirements to applicants with an income-based subsidy, and may not advertise preferences like "no vouchers" (Human Rights Act; Rental Housing Source of Income Amendment Act).

## Security deposits

- Maximum **one month's rent**.
- Must be held in an interest-bearing escrow account; interest paid to tenant for tenancies of 12+ months.
- Must be returned (with interest) within **45 days** after move-out, or the landlord must give written notice of intended deductions.

## Late fees and other charges

- Under the 2022 Fairness in Renting law, late fees are capped at **5% of monthly rent** and cannot be charged until rent is at least **5 days late**; one late fee per month (verify).
- Landlords may not charge fees not in the lease.

## Habitability and housing code

- Units must meet DC housing code (heat, hot water, pests, mold, lead-safe for pre-1978 buildings with children). Mold and lead disclosures are required in certain cases.
- Tenants can request DOB inspections; inspection and violation records may be searchable.
- Every rental unit must have a **Basic Business License** for rental housing (with limited exceptions). Unlicensed rentals are a red flag.

## Other protections relevant to search

- **TOPA (Tenant Opportunity to Purchase Act):** tenants get rights when a building is sold. Useful context for older buildings; single-family homes were partly exempted in 2018.
- **Eviction protections:** evictions require a court order; no evictions on extreme-weather days (temperature below freezing or very high heat — verify thresholds).
- **Tenant Bill of Rights:** landlords must provide it to new tenants.
- **Lease renewal:** in DC, tenants generally cannot be evicted at the end of a lease term except for causes specified in the law — leases typically convert to month-to-month.

## Fair housing (federal + DC Human Rights Act)

Protected traits in DC housing include race, color, religion, national origin, sex, age, marital status, personal appearance, sexual orientation, gender identity or expression, familial status, family responsibilities, disability, matriculation, political affiliation, genetic information, source of income, place of residence or business, status as a victim of intrafamily offense, and others (see OHR for the complete current list). See [10](10-risks-compliance-ethics.md) for how this constrains the AI.

## Voucher holders (DCHA)

- Housing Choice Voucher payment standards set the maximum gross rent (rent + utility allowance) the voucher will support, by bedroom count. Worksheets we found show figures that may be outdated — **always pull the current DCHA payment standard and utility allowance** before matching.
- Tenant typically pays ~30% of adjusted income toward rent if within the payment standard.
- Landlords must accept vouchers; the Compliance Advisor should flag "no vouchers" language as potentially unlawful.

## Red-flag checklist (Compliance Advisor)

| Code | Condition | Severity |
|------|-----------|----------|
| `FEE_OVER_CAP` | Application fee above current cap, or multiple pre-lease fees | High |
| `DEPOSIT_OVER_LIMIT` | Deposit > 1 month's rent | High |
| `SOI_DISCRIMINATION` | "No vouchers", income minimums applied to subsidized applicants | High |
| `NO_RENTAL_LICENSE` | No Basic Business License found for address | Medium |
| `CRIMINAL_Q_EARLY` | Application asks about criminal history before conditional offer | Medium |
| `LATE_FEE_EXCESSIVE` | Late fee > 5% or grace period < 5 days | Medium |
| `WAIVER_OF_RIGHTS` | Lease clause waiving statutory rights (repairs, notice, court) | Medium |
| `RENT_CONTROL_UNCLEAR` | Pre-1976 building with no exemption info | Info |

## Sources

- [DC Office of the Tenant Advocate](https://ota.dc.gov/) — rent control notices ([1](https://ota.dc.gov/node/1816006), [2](https://ota.dc.gov/node/1815961), [3](https://ota.dc.gov/node/1701371))
- [DC Rental Housing Commission](https://rhc.dc.gov/) — CPI, application fee notices, [eviction & screening rulemaking](https://rhc.dc.gov/node/1830556)
- [DC Code § 42-3505.10 (application fees / screening)](https://code.dccouncil.gov/us/dc/council/code/sections/42-3505.10)
- [DC Code Title 42, Chapter 35 (Rental Housing)](https://code.dccouncil.gov/us/dc/council/code/titles/42/chapters/35/index.full.html)
- [DC Law 25-65](https://code.dccouncil.gov/us/dc/council/laws/25-65)
- [OAG consumer alert on rental fees & protections](https://oag.dc.gov/release/attorney-general-schwalb-issues-consumer-alert-4)
- [Nolo — DC security deposit rules](https://www.nolo.com/legal-encyclopedia/dc-district-of-columbia-security-deposits-36203.html)
- [OHR — Source of Income in Housing notice (Nov 2025)](https://ohr.dc.gov/sites/default/files/dc/sites/ohr/Source%20of%20Income%20in%20Housing%20Notice%20%28English%29_November%202025.pdf)
- [OHR — Fair Housing](https://ohr.dc.gov/fairhousing)
- [DC Law 23-213 (source of income)](https://code.dccouncil.gov/us/dc/council/laws/23-213)
- [DCHA](https://www.dcha.net/)
- [DC BOE — Initiative 88 notice](https://dcboe.org/getmedia/d68dfca9-a5c9-4a71-b7da-780250d8f723/NOTICE-REGARDING-CLERICAL-CORRECTION-TO-I88-051526.pdf)
