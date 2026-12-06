---
name: unit-comparison
description: "Compare apartments side by side on size, bedrooms, bathrooms, layout, $/sq ft, in-unit features and building amenities, and score how well each meets the renter's must-haves. Use when a renter is choosing between specific apartments."
---

# Unit & Amenity Comparison

## Standard comparison rows

| Group | Rows |
|---|---|
| Space | beds, baths, sq ft, $/sq ft, layout (open/separate kitchen, den), floor, exposure/light |
| In-unit | washer/dryer, dishwasher, central AC, outdoor space, closet/storage, flooring |
| Building | elevator, step-free entry, gym, roof deck, package room, bike storage, controlled entry, staffed desk, parking |
| Policies | pets (types, weight, fees), smoking, subletting, lease lengths |
| Condition | year built/renovated, known code issues (`open-data-dc`) |

## Procedure

1. Fill each row from the listing; unknown = "?" (never assume).
2. Mark each must-have ✅/❌/? and each nice-to-have.
3. Compute an **amenities fit** score = (must-haves met ÷ must-haves) × 70 + (nice-to-haves met ÷ nice-to-haves) × 30.
4. Note standout differences in one line each ("B is 120 sq ft bigger but has no in-unit laundry").

## Output

A markdown comparison table (apartments as columns), the fit score row, and 3–5 bullet "key differences".

---
*Shared skill S15. Used by: apartment-analyst, leasing-broker, project-manager-agent, scoring-scientist, unit-quality-inspector, ux-designer.*
