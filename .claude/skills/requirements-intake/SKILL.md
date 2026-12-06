---
name: requirements-intake
description: "Turn a conversation with a renter into a structured renter profile: budget, move-in window, bedrooms, commute destinations, pets, must-haves, deal-breakers, voucher status, accessibility needs and priority weights. Use at the start of any apartment search."
---

# User Requirements Intake

## Required fields

max rent; move-in window; bedrooms (min); at least one commute destination or "none"; pets; deal-breakers.

## Optional fields

max all-in monthly cost; bathrooms; lease length; occupants count; must-haves; nice-to-haves; parking; voucher (bedroom size only); accessibility needs (only if volunteered); lifestyle preferences (quiet/lively, parks, walkability); priority ranking for scoring weights.

## How to ask

- 2–3 short questions at a time; friendly; offer examples.
- Convert vague wishes into criteria and confirm ("somewhere lively" → near restaurants/nightlife, accepts some noise?).
- Don't ask about income unless the renter wants an affordability check; then income is used only for math.
- Never ask about protected traits (`fair-housing-guardrails`). Never ask why someone has a voucher.

## Output — RenterProfile

```json
{"budget_max": null, "all_in_max": null, "move_in_start": null, "move_in_end": null,
 "beds_min": null, "baths_min": null, "lease_months": null, "pets": [],
 "commute_destinations": [{"label": "", "address": "", "mode": "transit", "max_min": 30, "weight": 1}],
 "must_haves": [], "nice_to_haves": [], "deal_breakers": [], "parking": false,
 "voucher": {"has_voucher": false, "bedroom_size": null}, "accessibility": [],
 "lifestyle": [], "weights": {"affordability": 30, "value": 10, "commute": 25,
 "amenities": 15, "neighborhood": 10, "quality": 10}}
```

End by reading back a 3–5 line summary and asking the renter to confirm.

---
*Shared skill S24. Used by: product-manager, project-manager-agent, prompt-designer, ux-designer.*
