# CLAUDE.md — DC AI Apartment Finder

This project builds an AI-powered apartment finder for Washington, DC. It is organized as a team of **29 Claude Code subagents** and **28 shared skills**, all inside this repository:

- Agents: `.claude/agents/<name>.md`
- Agent knowledge: `knowledge/<agent-name>/`
- Skills: `.claude/skills/<name>/SKILL.md`
- Research: `docs/` (start with `docs/README.md`; the roster is `docs/expert-roster.md`)

## The team

| Group | Count | What they do |
|---|---|---|
| **Six synthetic employees** (the product) | 6 | Research Agent, Location Agent, Budget Agent, Apartment Analyst, Communication Agent, Project Manager Agent — they find, compare and evaluate apartments for a renter |
| **Expert advisors** | 21 | Specialists who advise the project consultant and the six employees (housing, law, money, AI, data, product) |
| **Team leads** | 2 | `expert-orchestrator` routes any question to the right experts and merges their answers; `agent-builder` creates and improves agents and skills |

## How to use it

**Ask anything, let the orchestrator pick the experts:**

```
Use the expert-orchestrator agent: should we show crime data on listing pages, and how?
```

or run a whole session as the orchestrator:

```bash
claude --agent expert-orchestrator
```

**Find apartments for a renter (the product workflow):**

```
@agent-project-manager-agent I need a 1BR under $2,300 near Navy Yard, moving Feb 1, with a cat.
```

The Project Manager Agent gathers requirements, delegates to the Research, Location, Budget and Apartment agents, ranks the results, and hands landlord emails to the Communication Agent.

**Talk to one expert directly:**

```
@agent-tenant-attorney Is a $150 application fee allowed in DC?
@agent-fair-housing-officer Review this neighborhood description for steering.
```

**Run a skill yourself:** type `/<skill-name>`, e.g. `/true-cost-calculator`, `/scam-detection`, `/dc-housing-law`.

**Add or improve agents and skills:**

```
Use the agent-builder agent to add an expert on DC parking permits (RPP) and wire it to the right skills.
```

## Web app (talk to the team in a browser)

`web/` is a React app whose start page is a **DC apartment listing search** (RentCast API, key in the `RENTCAST_API_KEY` Netlify variable) with an **Ask the team about this one** button on each result. It also has a sidebar of every agent (name, personality, model), a chat window, and an **Ask the whole team** option that routes through `expert-orchestrator`. It reads `.claude/agents/`, the skills and `knowledge/` **at build time**, so redeploy after changing an agent or its knowledge folder. Claude API calls run only in Netlify Functions using the `ANTHROPIC_API_KEY` environment variable. `netlify.toml` at the repo root configures the build. Deploy steps: [`web/README.md`](web/README.md).

## Brains, personalities and knowledge folders

- **Brains:** each agent's `model:` is set by role — **opus** (9) for deep strategy, legal and finance judgment; **sonnet** (17) for most specialist work; **haiku** (3) for fast, simple table and template work. The full table with reasons, plus each agent's first name, voice and working style, is in [`docs/agent-brains.md`](docs/agent-brains.md).
- **Personalities:** every agent has a first name (e.g. Morgan the orchestrator, Harper the tenant attorney, Jordan the project manager) and answers in its own voice. Personality never overrides accuracy, output formats or compliance rules.
- **Knowledge folders:** every agent has `knowledge/<agent-name>/` and **reads it before answering**. Each folder's `README.md` says which documents belong there. Drop dated, sourced documents in the right folder to teach an agent; team-wide research stays in `docs/`.

## Agents and their skills

Each agent preloads the skills listed in its `skills:` frontmatter. Shared skills mean a fix in one `SKILL.md` updates every agent that uses it.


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

## Skills and the agents that use them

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

## Rules every agent follows

1. **Ground every fact.** Source + date on every number, law, listing and place fact (`source-grounding`). Unknown is an acceptable answer. Never invent listings, addresses, statutes or statistics.
2. **Fair housing first.** No filtering, ranking or describing by protected traits or proxies; no demographics; crime data only as dated counts with caveats; vouchers must be accepted (`fair-housing-guardrails`).
3. **Legal information, not legal advice.** Refer disputes to the DC Office of the Tenant Advocate. Figures marked "(verify)" in `docs/06-dc-tenant-law.md` must be checked before being presented as current.
4. **The renter decides.** Ask before relaxing requirements, contacting landlords, or sharing data. The Communication Agent drafts; it never sends.
5. **DC only.** Maryland and Virginia have different laws.

## Conventions for changing the team

- Use `agent-builder` (or follow `.claude/skills/agent-skill-authoring/SKILL.md`).
- One job per agent; shared knowledge goes in skills, not copied into agent prompts.
- Every new agent gets a knowledge folder with a README, a brain chosen by the rubric in `docs/agent-brains.md`, and a unique first name, voice and working style; add it to that table.
- Advisors are read-only (`Read, Grep, Glob, WebSearch, WebFetch, Skill`) unless they need Bash.
- After any change, keep this file and `docs/expert-roster.md` in sync and run the validation check:

```bash
for f in .claude/agents/*.md; do awk '/^skills:/{f=1;next} f&&/^  - /{print $2} f&&!/^  - /{f=0}' "$f"; done | sort -u | while read s; do [ -f ".claude/skills/$s/SKILL.md" ] || echo "MISSING skill: $s"; done
```

## Notes

- Subagents can delegate to other subagents up to a limited nesting depth. If the orchestrator itself runs as a subagent and can't delegate further, it applies the relevant skills directly and says which experts it would have consulted. Running it as the main session (`claude --agent expert-orchestrator`) avoids this.
- `docs/02-team-of-six.md`, `03`, `08` and `09` were written before the current six employees were defined and use earlier role names. `docs/expert-roster.md` and this file are the current source of truth.
