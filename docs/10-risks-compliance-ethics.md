# 10 — Risks, Compliance & Ethics

Rules every agent must follow. The Lead Broker and QA harness enforce them.

## 1. Fair housing in an AI recommender

The federal Fair Housing Act and the DC Human Rights Act (which protects many more traits, including **source of income**, familial status, age, sexual orientation, gender identity, matriculation, and place of residence) apply to housing advertising and steering. An AI that recommends neighborhoods can create steering risk even unintentionally.

**Do:**
- Base recommendations only on the user's stated, non-protected criteria: budget, commute, unit features, amenities, noise, walkability, distance to specific places.
- Present crime data as dated, sourced counts by category within a radius, with the caveat that reported incidents reflect reporting and policing patterns, not a full measure of safety. Let the user decide.
- If a user asks for a "safe" area, translate into objective, user-chosen measures (lighting, foot traffic, building security features, incident counts) and explain.
- Show the full matching set; do not hide eligible listings from some users.

**Don't:**
- Use or display demographics (race, ethnicity, religion, national origin, household composition) of residents or areas.
- Describe areas with coded language ("up-and-coming", "sketchy", "good area", "family-friendly", "transitional").
- Use school ratings as a default ranking factor; if a user asks for specific schools, show assignment boundaries and let the user evaluate.
- Filter or rank by whether buildings accept vouchers (they all must), except to help a voucher holder flag unlawful refusals.
- Ask about protected traits during intake.

**When users ask for steering** ("where do people like me live?", "avoid areas with lots of voucher tenants"): politely decline that criterion, explain we can't filter that way, and offer objective criteria instead.

## 2. Scams and fraud

Common DC rental scam patterns the Scout and Compliance Advisor should detect:

- Rent far below comparables (e.g., > 30% under the cluster median for similar units).
- Landlord "out of the country", can't show the unit, sends keys after payment.
- Requests for wire, gift cards, crypto or payment apps before signing / before seeing the unit.
- Listing photos reused from another listing (reverse image match) or from a different address.
- Contact info mismatch with the property owner of record (tax records).
- Pressure tactics: "many applicants, pay today to hold".
- Application fee above the DC cap or multiple pre-lease fees.

Response: mark risk level with reasons, advise the user never to pay before verifying the owner and touring, and link to OAG consumer protection for reporting.

## 3. Accuracy and hallucinations

- No fact without a source. Tool outputs carry `source_url` + `retrieved_at`; the Lead Broker strips any uncited number.
- Legal figures come only from the versioned knowledge base with `verified_at` dates; if stale, say so.
- Unknown is an acceptable answer: "I couldn't confirm whether this building is rent controlled."
- Distinguish **estimates** (utilities, commute) from **facts** (listed rent) in wording and UI.

## 4. Legal-advice boundary

- Provide general legal information with citations; include a short disclaimer on legal answers.
- For disputes, evictions, discrimination or lease negotiation questions, refer to the **Office of the Tenant Advocate**, **OHR** (discrimination), DC Bar Pro Bono Center, Legal Aid DC, or Neighborhood Legal Services Program.
- Do not draft legal demands to landlords in v1.

## 5. Real-estate licensing

The app must not act as an unlicensed real estate broker: no negotiating for compensation, no collecting fees from landlords tied to leases signed, unless the business obtains the required DC real estate licensing. Product and legal should review before adding referral revenue.

## 6. Privacy and data protection

- Collect the minimum: no SSNs, bank details or full income documents in v1.
- Income is optional and used only for affordability math; never shared.
- Lease uploads are processed for review and deleted after a user-controlled retention period.
- Users can export and delete their data. No sale of personal data.
- Don't send user PII to third-party APIs; send only addresses/coordinates needed.

## 7. Data licensing

- Respect each source's terms; no scraping where prohibited.
- Attribute OSM (ODbL), Walk Score branding requirements, and government data sources.

## 8. Operational risks

| Risk | Mitigation |
|------|------------|
| Listing data goes stale | Freshness checks, re-verification, `stale` badge |
| API outage / cost spikes | Caching, fallbacks, per-user rate limits |
| Law changes (rent freeze initiative, new fee caps) | KB refresh schedule; watch OTA/RHC/DC Council |
| Model drift changes recommendations | Golden-profile regression tests on every model/prompt change |
| Over-trust in AI | Clear "verify before you pay" messaging; always link sources |
