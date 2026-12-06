# Expert Roster — Advisors to the Project Consultant

These are the experts a consultant would want around them while building the DC AI Apartment Finder. Each role is written so it can become its own **advisor agent**. They are separate from the six synthetic employees inside the product: the advisors help *design, check and improve* those employees.

**The six product employees (the "team" being built):**

| # | Employee | Responsibility |
|---|----------|----------------|
| P1 | Research Agent | Searches apartment listings in Washington |
| P2 | Location Agent | Evaluates neighborhoods, transportation, safety information and nearby amenities |
| P3 | Budget Agent | Compares rent, utilities, deposits and additional fees |
| P4 | Apartment Analyst | Compares sizes, bedrooms, bathrooms, amenities and features |
| P5 | Communication Agent | Prepares emails and messages to landlords and property managers |
| P6 | Project Manager Agent | Coordinates the other five and produces the final recommendations |

---

## Part 1 — The experts

Grouped by domain. Each has a one-line job description, the research docs it relies on, and the product employees it mainly advises.

### A. DC housing and real estate

| ID | Expert | One-line job description | Key docs | Advises |
|----|--------|--------------------------|----------|---------|
| E01 | **DC Residential Leasing Broker** | Explains how DC rentals are actually found, shown, applied for and leased, so the agents copy real-world practice. | 04, 05 | P1, P4, P5, P6 |
| E02 | **DC Rental Market Economist** | Interprets rent levels, comparables, concessions and seasonality so price judgments are grounded in market data. | 04, 07 | P1, P3, P6 |
| E03 | **DC Neighborhood & Urban Planning Specialist** | Supplies accurate, neutral neighborhood knowledge (clusters, wards, quadrants, housing stock, development). | 05, 07 | P2 |
| E04 | **Transit & Commute Analyst** | Designs commute measurement using Metro, bus, bikeshare and routing data. | 05, 07 | P2, P3 |
| E05 | **Public Safety Data Analyst** | Defines how crime and incident data is shown fairly, with context and caveats. | 05, 07, 10 | P2 |
| E06 | **Affordable Housing & Voucher Specialist** | Advises on Housing Choice Vouchers, DCHA payment standards, Inclusionary Zoning and income-restricted units. | 06, 07 | P1, P3, P5 |
| E07 | **Property Management Operations Expert** | Explains how landlords and managers handle inquiries, fees, utilities (RUBS), screening and lease terms. | 04, 06 | P3, P4, P5 |
| E08 | **Building & Unit Quality Inspector** | Defines what to compare in a unit (layout, square footage, condition, code issues) and what to ask on tours. | 06, 08 | P4 |

### B. Legal, compliance and trust

| ID | Expert | One-line job description | Key docs | Advises |
|----|--------|--------------------------|----------|---------|
| E09 | **DC Landlord–Tenant Attorney** | Keeps rent control, fee caps, deposits, screening and lease rules correct and current. | 06 | P3, P5, P6 |
| E10 | **Fair Housing & Civil Rights Compliance Officer** | Prevents steering and discrimination in search, ranking, wording and messages, including source-of-income rules. | 06, 10 | All |
| E11 | **Rental Fraud & Scam Investigator** | Defines scam patterns and checks (price outliers, payment requests, fake owners, reused photos). | 10 | P1, P5, P6 |
| E12 | **Privacy & Data Licensing Counsel** | Governs what user data is collected and shared, and which listing and map sources may legally be used. | 07, 09, 10 | P1, P5, P6 |

### C. Money and communication

| ID | Expert | One-line job description | Key docs | Advises |
|----|--------|--------------------------|----------|---------|
| E13 | **Renter Personal Finance Advisor** | Builds the true-cost model: net effective rent, utilities, fees, move-in costs and affordability rules of thumb. | 04, 06, 08 | P3 |
| E14 | **Business Communications Writer** | Sets tone, templates and etiquette for professional messages to landlords and property managers. | 03, 06, 10 | P5 |

### D. AI, data and product

| ID | Expert | One-line job description | Key docs | Advises |
|----|--------|--------------------------|----------|---------|
| E15 | **Multi-Agent AI Architect** | Designs how the six agents divide work, hand off tasks and recover from failures. | 03, 09 | P6, all |
| E16 | **Prompt & Conversation Designer** | Writes agent instructions and the user conversation so agents ask good questions and explain clearly. | 02, 03, 10 | All |
| E17 | **Real Estate Data Engineer** | Builds listing ingestion, cleanup, de-duplication, geocoding and the data model. | 07, 09 | P1, P2, P4 |
| E18 | **Recommendation & Scoring Data Scientist** | Designs the ranking model, weights, missing-data handling and explanations. | 08 | P3, P4, P6 |
| E19 | **AI Evaluation & QA Lead** | Builds test sets and audits for accuracy, grounding, hallucinations, fairness and scam detection. | 08, 10 | All |
| E20 | **UX Researcher & Accessibility Designer** | Shapes the renter journey, comparison views and accessible interface around real renter needs. | 01, 08 | P4, P6 |
| E21 | **Product Manager** | Owns scope, priorities, success metrics and the phased roadmap. | 01, 09 | P6 |

---

## Part 2 — Skills

Each skill is a capability an agent needs. A skill is written once and shared by every agent that lists it.

Agent codes: **E01–E21** = expert advisors above; **P1–P6** = product employees.

| ID | Skill | What it lets an agent do | Expert agents | Product agents |
|----|-------|--------------------------|---------------|----------------|
| S01 | **DC Housing Law Lookup** | Look up current rent control, fee caps, deposit, screening and late-fee rules from a versioned, cited knowledge base | E06, E07, E09, E10, E11, E13, E14 | P3, P5, P6 |
| S02 | **Fair Housing Guardrails** | Detect and block steering, protected-trait questions, coded neighborhood language and source-of-income discrimination | E01, E03, E05, E06, E10, E14, E16, E19 | P1, P2, P3, P4, P5, P6 |
| S03 | **Listing Search & Normalization** | Query permitted listing sources and turn results into a standard listing record | E01, E02, E17 | P1 |
| S04 | **Listing De-duplication & Freshness Check** | Merge the same unit from several sites and flag stale listings | E01, E17 | P1, P6 |
| S05 | **DC Geocoding (MAR)** | Turn addresses into coordinates, quadrant, ward, ANC and neighborhood cluster | E03, E04, E05, E17 | P1, P2 |
| S06 | **Commute Routing** | Compute door-to-door transit, walk, bike and drive times to the user's destinations | E04, E17 | P2, P3 |
| S07 | **Transit Data (WMATA / GTFS / Bikeshare)** | Find nearby Metro stations, lines, bus routes, bikeshare docks and fares | E03, E04 | P2, P3 |
| S08 | **Neighborhood Profile Builder** | Assemble neutral facts about an area: amenities, parks, groceries, noise sources, development | E01, E03 | P2 |
| S09 | **Public Safety Data Reporting** | Pull dated incident counts by category within a radius and present them with caveats | E05, E10 | P2 |
| S10 | **Open Data DC Access** | Query DC datasets: crime, permits, property records, business licenses, 311 requests, floodplains | E03, E05, E08, E09, E17 | P1, P2, P4 |
| S11 | **Market Comparables Analysis** | Find comparable listings and place a price within its neighborhood and bedroom range | E01, E02, E13, E18 | P3, P4 |
| S12 | **True Cost Calculator** | Compute net effective rent, estimated utilities, monthly fees and total move-in cost | E02, E07, E13 | P3 |
| S13 | **Voucher & Affordable Housing Matching** | Check rent and utilities against DCHA payment standards and find income-restricted units | E06, E13 | P1, P3 |
| S14 | **Rent Control Status Estimator** | Estimate whether a unit is likely rent controlled from year built and owner records | E02, E09 | P3, P4 |
| S15 | **Unit & Amenity Comparison** | Compare size, bedrooms, bathrooms, layout, features and building amenities side by side | E01, E08, E18, E20 | P4, P6 |
| S16 | **Lease & Fee Review** | Read listing terms or a lease and flag clauses or fees that may conflict with DC law | E07, E09, E11 | P3, P5 |
| S17 | **Scam Detection** | Score listings for fraud signals and explain the reasons | E01, E11, E19 | P1, P5, P6 |
| S18 | **Landlord Message Drafting** | Write clear, polite inquiry, tour-request, question and follow-up messages for the user to approve | E07, E14, E16 | P5 |
| S19 | **Tour & Application Checklists** | Produce questions to ask, things to inspect and documents to prepare | E01, E07, E08 | P4, P5 |
| S20 | **Scoring & Ranking Engine** | Apply weighted scores, handle missing data and rank apartments | E15, E18 | P6 |
| S21 | **Recommendation Explanation Writer** | Turn scores into plain-language reasons, tradeoffs and comparison tables | E16, E18, E20 | P6 |
| S22 | **Source Citation & Fact Grounding** | Attach a source and date to every fact and remove anything uncited | E02, E09, E12, E15, E19 | P1, P2, P3, P4, P5, P6 |
| S23 | **Agent Task Coordination** | Plan work, dispatch tasks to agents, merge results and resolve conflicts | E15, E21 | P6 |
| S24 | **User Requirements Intake** | Turn a conversation into a structured renter profile with priorities | E16, E20, E21 | P6 |
| S25 | **Privacy & Data Handling** | Minimize, protect and share user data only with consent, and respect source licenses | E12, E15, E17 | P1, P5, P6 |
| S26 | **Quality Evaluation & Testing** | Run test sets for accuracy, fairness, scam detection and consistency | E10, E19, E21 | P6 |

### Skills per product employee (quick view)

| Product employee | Skills |
|------------------|--------|
| P1 Research Agent | S02, S03, S04, S05, S10, S13, S17, S22, S25 |
| P2 Location Agent | S02, S05, S06, S07, S08, S09, S10, S22 |
| P3 Budget Agent | S01, S02, S06, S07, S11, S12, S13, S14, S16, S22 |
| P4 Apartment Analyst | S02, S10, S11, S14, S15, S19, S22 |
| P5 Communication Agent | S01, S02, S16, S17, S18, S19, S22, S25 |
| P6 Project Manager Agent | S01, S02, S04, S15, S17, S20, S21, S22, S23, S24, S25, S26 |

### Most shared skills

1. **S02 Fair Housing Guardrails** — all 6 product employees and 8 experts
2. **S22 Source Citation & Fact Grounding** — all 6 product employees and 5 experts
3. **S01 DC Housing Law Lookup** — 3 product employees and 7 experts
4. **S10 Open Data DC Access** — 3 product employees and 5 experts

Build these four first: almost every agent depends on them.

---

## Part 3 — Built as Claude Code agents and skills

Every role above is a project subagent in `.claude/agents/`, and every skill is a project skill in `.claude/skills/<name>/SKILL.md`. Two team leads and two skills were added for them:

- **X1 `expert-orchestrator`** — takes any question, decides which experts to bring in, has them work together, and returns one combined answer.
- **X2 `agent-builder`** — creates new agents and skills and improves existing ones.
- **S27 `agent-skill-authoring`** — file formats and team conventions for building agents and skills (agent-builder, ai-architect, prompt-designer).
- **S28 `expert-panel-synthesis`** — merging several experts' answers into one (expert-orchestrator, project-manager-agent).

Usage is explained in [`CLAUDE.md`](../CLAUDE.md).

### Agent files


**A. DC housing and real estate**

| ID | Agent | Job | Skills |
|---|---|---|---|
| E01 | `leasing-broker` | Explains how DC rentals are actually found, shown, applied for and leased, so the agents copy real-world practice. | fair-housing-guardrails, listing-search, listing-dedup-freshness, neighborhood-profile, market-comparables, unit-comparison, scam-detection, tour-application-checklists |
| E02 | `market-economist` | Interprets rent levels, comparables, concessions and seasonality so price judgments are grounded in market data. | listing-search, market-comparables, true-cost-calculator, rent-control-estimator, source-grounding |
| E03 | `neighborhood-planner` | Supplies accurate, neutral neighborhood knowledge (clusters, wards, quadrants, housing stock, development). | fair-housing-guardrails, dc-geocoding, transit-data, neighborhood-profile, open-data-dc |
| E04 | `transit-analyst` | Designs commute measurement using Metro, bus, bikeshare and routing data. | dc-geocoding, commute-routing, transit-data |
| E05 | `public-safety-analyst` | Defines how crime and incident data is shown fairly, with context and caveats. | fair-housing-guardrails, dc-geocoding, public-safety-reporting, open-data-dc |
| E06 | `affordable-housing-specialist` | Advises on Housing Choice Vouchers, DCHA payment standards, Inclusionary Zoning and income-restricted units. | dc-housing-law, fair-housing-guardrails, voucher-affordable-matching |
| E07 | `property-management-expert` | Explains how landlords and managers handle inquiries, fees, utilities (RUBS), screening and lease terms. | dc-housing-law, true-cost-calculator, lease-fee-review, landlord-message-drafting, tour-application-checklists |
| E08 | `unit-quality-inspector` | Defines what to compare in a unit (layout, square footage, condition, code issues) and what to ask on tours. | open-data-dc, unit-comparison, tour-application-checklists |

**B. Legal, compliance and trust**

| ID | Agent | Job | Skills |
|---|---|---|---|
| E09 | `tenant-attorney` | Keeps rent control, fee caps, deposits, screening and lease rules correct and current. | dc-housing-law, open-data-dc, rent-control-estimator, lease-fee-review, source-grounding |
| E10 | `fair-housing-officer` | Prevents steering and discrimination in search, ranking, wording and messages, including source-of-income rules. | dc-housing-law, fair-housing-guardrails, public-safety-reporting, quality-evaluation |
| E11 | `scam-investigator` | Defines scam patterns and checks (price outliers, payment requests, fake owners, reused photos). | dc-housing-law, lease-fee-review, scam-detection |
| E12 | `privacy-licensing-counsel` | Governs what user data is collected and shared, and which listing and map sources may legally be used. | source-grounding, privacy-data-handling |

**C. Money and communication**

| ID | Agent | Job | Skills |
|---|---|---|---|
| E13 | `renter-finance-advisor` | Builds the true-cost model: net effective rent, utilities, fees, move-in costs and affordability rules of thumb. | dc-housing-law, market-comparables, true-cost-calculator, voucher-affordable-matching |
| E14 | `communications-writer` | Sets tone, templates and etiquette for professional messages to landlords and property managers. | dc-housing-law, fair-housing-guardrails, landlord-message-drafting |

**D. AI, data and product**

| ID | Agent | Job | Skills |
|---|---|---|---|
| E15 | `ai-architect` | Designs how the six agents divide work, hand off tasks and recover from failures. | scoring-ranking, source-grounding, agent-coordination, privacy-data-handling, agent-skill-authoring |
| E16 | `prompt-designer` | Writes agent instructions and the user conversation so agents ask good questions and explain clearly. | fair-housing-guardrails, landlord-message-drafting, recommendation-explanations, requirements-intake, agent-skill-authoring |
| E17 | `data-engineer` | Builds listing ingestion, cleanup, de-duplication, geocoding and the data model. | listing-search, listing-dedup-freshness, dc-geocoding, commute-routing, open-data-dc, privacy-data-handling |
| E18 | `scoring-scientist` | Designs the ranking model, weights, missing-data handling and explanations. | market-comparables, unit-comparison, scoring-ranking, recommendation-explanations |
| E19 | `qa-lead` | Builds test sets and audits for accuracy, grounding, hallucinations, fairness and scam detection. | fair-housing-guardrails, scam-detection, source-grounding, quality-evaluation |
| E20 | `ux-designer` | Shapes the renter journey, comparison views and accessible interface around real renter needs. | unit-comparison, recommendation-explanations, requirements-intake |
| E21 | `product-manager` | Owns scope, priorities, success metrics and the phased roadmap. | agent-coordination, requirements-intake, quality-evaluation |

**P. Product employees (the six synthetic employees)**

| ID | Agent | Job | Skills |
|---|---|---|---|
| P1 | `research-agent` | Searches apartment listings in Washington. | fair-housing-guardrails, listing-search, listing-dedup-freshness, dc-geocoding, open-data-dc, voucher-affordable-matching, scam-detection, source-grounding, privacy-data-handling |
| P2 | `location-agent` | Evaluates neighborhoods, transportation, safety information, and nearby amenities. | fair-housing-guardrails, dc-geocoding, commute-routing, transit-data, neighborhood-profile, public-safety-reporting, open-data-dc, source-grounding |
| P3 | `budget-agent` | Compares rent, utilities, deposits, and additional fees. | dc-housing-law, fair-housing-guardrails, commute-routing, transit-data, market-comparables, true-cost-calculator, voucher-affordable-matching, rent-control-estimator, lease-fee-review, source-grounding |
| P4 | `apartment-analyst` | Compares apartment sizes, bedrooms, bathrooms, amenities, and features. | fair-housing-guardrails, open-data-dc, market-comparables, rent-control-estimator, unit-comparison, tour-application-checklists, source-grounding |
| P5 | `communication-agent` | Prepares emails and messages to landlords and property managers. | dc-housing-law, fair-housing-guardrails, lease-fee-review, scam-detection, landlord-message-drafting, tour-application-checklists, source-grounding, privacy-data-handling |
| P6 | `project-manager-agent` | Coordinates the other five agents and produces the final apartment recommendations. | dc-housing-law, fair-housing-guardrails, listing-dedup-freshness, unit-comparison, scam-detection, scoring-ranking, recommendation-explanations, source-grounding, agent-coordination, requirements-intake, privacy-data-handling, quality-evaluation, expert-panel-synthesis |

**X. Team leads**

| ID | Agent | Job | Skills |
|---|---|---|---|
| X1 | `expert-orchestrator` | Takes any question, decides which experts to bring in, has them work together, and returns one combined answer. | agent-coordination, expert-panel-synthesis, source-grounding, fair-housing-guardrails |
| X2 | `agent-builder` | Creates new agents and skills and improves existing ones. | agent-skill-authoring, fair-housing-guardrails, source-grounding |


### Skill files

| ID | Skill | Used by |
|---|---|---|
| S01 | `dc-housing-law` — DC Housing Law Lookup | affordable-housing-specialist, budget-agent, communication-agent, communications-writer, fair-housing-officer, project-manager-agent, property-management-expert, renter-finance-advisor, scam-investigator, tenant-attorney |
| S02 | `fair-housing-guardrails` — Fair Housing Guardrails | affordable-housing-specialist, agent-builder, apartment-analyst, budget-agent, communication-agent, communications-writer, expert-orchestrator, fair-housing-officer, leasing-broker, location-agent, neighborhood-planner, project-manager-agent, prompt-designer, public-safety-analyst, qa-lead, research-agent |
| S03 | `listing-search` — Listing Search & Normalization | data-engineer, leasing-broker, market-economist, research-agent |
| S04 | `listing-dedup-freshness` — Listing De-duplication & Freshness Check | data-engineer, leasing-broker, project-manager-agent, research-agent |
| S05 | `dc-geocoding` — DC Geocoding (MAR) | data-engineer, location-agent, neighborhood-planner, public-safety-analyst, research-agent, transit-analyst |
| S06 | `commute-routing` — Commute Routing | budget-agent, data-engineer, location-agent, transit-analyst |
| S07 | `transit-data` — Transit Data (WMATA / GTFS / Bikeshare) | budget-agent, location-agent, neighborhood-planner, transit-analyst |
| S08 | `neighborhood-profile` — Neighborhood Profile Builder | leasing-broker, location-agent, neighborhood-planner |
| S09 | `public-safety-reporting` — Public Safety Data Reporting | fair-housing-officer, location-agent, public-safety-analyst |
| S10 | `open-data-dc` — Open Data DC Access | apartment-analyst, data-engineer, location-agent, neighborhood-planner, public-safety-analyst, research-agent, tenant-attorney, unit-quality-inspector |
| S11 | `market-comparables` — Market Comparables Analysis | apartment-analyst, budget-agent, leasing-broker, market-economist, renter-finance-advisor, scoring-scientist |
| S12 | `true-cost-calculator` — True Cost Calculator | budget-agent, market-economist, property-management-expert, renter-finance-advisor |
| S13 | `voucher-affordable-matching` — Voucher & Affordable Housing Matching | affordable-housing-specialist, budget-agent, renter-finance-advisor, research-agent |
| S14 | `rent-control-estimator` — Rent Control Status Estimator | apartment-analyst, budget-agent, market-economist, tenant-attorney |
| S15 | `unit-comparison` — Unit & Amenity Comparison | apartment-analyst, leasing-broker, project-manager-agent, scoring-scientist, unit-quality-inspector, ux-designer |
| S16 | `lease-fee-review` — Lease & Fee Review | budget-agent, communication-agent, property-management-expert, scam-investigator, tenant-attorney |
| S17 | `scam-detection` — Scam Detection | communication-agent, leasing-broker, project-manager-agent, qa-lead, research-agent, scam-investigator |
| S18 | `landlord-message-drafting` — Landlord Message Drafting | communication-agent, communications-writer, prompt-designer, property-management-expert |
| S19 | `tour-application-checklists` — Tour & Application Checklists | apartment-analyst, communication-agent, leasing-broker, property-management-expert, unit-quality-inspector |
| S20 | `scoring-ranking` — Scoring & Ranking Engine | ai-architect, project-manager-agent, scoring-scientist |
| S21 | `recommendation-explanations` — Recommendation Explanation Writer | project-manager-agent, prompt-designer, scoring-scientist, ux-designer |
| S22 | `source-grounding` — Source Citation & Fact Grounding | agent-builder, ai-architect, apartment-analyst, budget-agent, communication-agent, expert-orchestrator, location-agent, market-economist, privacy-licensing-counsel, project-manager-agent, qa-lead, research-agent, tenant-attorney |
| S23 | `agent-coordination` — Agent Task Coordination | ai-architect, expert-orchestrator, product-manager, project-manager-agent |
| S24 | `requirements-intake` — User Requirements Intake | product-manager, project-manager-agent, prompt-designer, ux-designer |
| S25 | `privacy-data-handling` — Privacy & Data Handling | ai-architect, communication-agent, data-engineer, privacy-licensing-counsel, project-manager-agent, research-agent |
| S26 | `quality-evaluation` — Quality Evaluation & Testing | fair-housing-officer, product-manager, project-manager-agent, qa-lead |
| S27 | `agent-skill-authoring` — Agent & Skill Authoring | agent-builder, ai-architect, prompt-designer |
| S28 | `expert-panel-synthesis` — Expert Panel Synthesis | expert-orchestrator, project-manager-agent |
