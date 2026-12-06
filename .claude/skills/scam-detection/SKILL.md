---
name: scam-detection
description: "Score a rental listing or landlord message for fraud signals (price far below market, pay-before-viewing, owner abroad, wire/gift card/crypto payment, reused photos, owner mismatch) and explain the risk. Use on every listing before recommending it and on any landlord reply."
---

# Scam Detection

Background: `docs/10-risks-compliance-ethics.md` (scams section).

## Signals and points

| Signal | Points |
|---|---|
| Rent > 30% below comparable median (`market-comparables`) | 3 |
| Payment requested before tour or lease (deposit "to hold") | 3 |
| Wire transfer, gift cards, crypto, or payment app to an individual | 3 |
| Landlord abroad / can't show unit / keys mailed | 3 |
| Contact person doesn't match owner of record or licensed manager | 2 |
| Photos found on another listing or address | 2 |
| Pressure ("many applicants, pay today") | 1 |
| Application fee over DC cap or several pre-lease fees | 1 |
| No rental license found | 1 |
| Vague/no address, or refuses to give unit number | 1 |

## Risk level

0–1 **low** · 2–3 **medium** · 4+ **high** (recommend `blocked` — do not recommend; show in "held back" with reasons).

## Output

```
Scam risk: low | medium | high (<points>)
Signals: <list>
Advice: Don't pay anything before touring in person and verifying the owner (DC property records) and rental license.
Report scams: DC Office of the Attorney General consumer protection.
```

---
*Shared skill S17. Used by: communication-agent, leasing-broker, project-manager-agent, qa-lead, research-agent, scam-investigator.*
