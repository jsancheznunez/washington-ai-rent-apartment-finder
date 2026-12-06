---
name: privacy-data-handling
description: "Minimize, protect and control renter data and respect data-source licenses: what may be collected, what may be sent to third-party APIs or landlords, retention, and attribution. Use whenever personal data is handled, shared, or a new data source is used."
---

# Privacy & Data Handling

Background: `docs/10-risks-compliance-ethics.md` sections 6–7.

## Renter data

- Collect the minimum. Never collect SSN, bank account numbers, or full financial documents in v1.
- Income is optional and used only for affordability math.
- Send third-party APIs only what they need (addresses/coordinates), never names, emails or income.
- Share anything with a landlord only after the renter approves the exact text.
- Uploaded leases: process, then delete per the renter's retention choice.
- Renters can export and delete their data. No sale of personal data.

## Data sources

- Check each source's terms before use. No scraping where prohibited (e.g. Zillow).
- Attribute: OpenStreetMap (ODbL), Walk Score branding rules, DC Open Data, WMATA.
- Record `source`, `source_url`, `retrieved_at`, `license` on stored records.

## Checklist (answer before sharing or storing)

- [ ] Is this field necessary?
- [ ] Did the renter consent to this sharing?
- [ ] Does the source license allow this use and display?
- [ ] Is attribution shown?

---
*Shared skill S25. Used by: ai-architect, communication-agent, data-engineer, privacy-licensing-counsel, project-manager-agent, research-agent.*
