# 05 — DC Neighborhoods

Reference profiles for the Neighborhood Analyst and Listing Scout. Profiles describe **places, transit, housing stock and amenities** — never the people who live there. Price tiers are relative and approximate; use live comparables for actual numbers.

## Geography primer

- DC is split into **four quadrants** (NW, NE, SE, SW) centered on the Capitol. The same address can exist in two quadrants — always store the quadrant.
- **8 Wards** (political districts) and ~40 **Advisory Neighborhood Commissions (ANCs)**. Useful for linking to local government data.
- Neighborhood names are informal and overlap; use the DC Office of Planning "Neighborhood Clusters" (39 clusters) as the canonical geography for data joins, with popular names as aliases.
- **Metrorail lines:** Red, Orange, Blue, Silver, Green, Yellow. Being within a 10-minute walk of a station is a strong rent driver.

## Price tiers (relative)

`$$$$` = top of market · `$$$` = above median · `$$` = near median · `$` = below median

## Profiles

| Neighborhood | Quad/Ward | Nearest Metro (lines) | Tier | Housing stock | Notes for matching |
|--------------|-----------|-----------------------|------|---------------|--------------------|
| **West End / Foggy Bottom** | NW / 2 | Foggy Bottom–GWU (OR/BL/SV) | $$$$ | High-rise, luxury, GWU | Walk to downtown, State Dept, World Bank/IMF |
| **Georgetown** | NW / 2 | None (bus/Circulator, ~15 min walk to Foggy Bottom or Rosslyn) | $$$$ | Rowhouses, small buildings | Historic, retail, waterfront; no Metro is a key tradeoff |
| **Dupont Circle** | NW / 2 | Dupont Circle (RD) | $$$$ | Rowhouse apartments, older mid-rise | Very walkable, dining, embassies |
| **Logan Circle / 14th St** | NW / 2 | Between Dupont, U St, Shaw | $$$$ | New mid-rise + Victorian rowhouses | Restaurant/nightlife corridor (noise) |
| **Penn Quarter / Chinatown** | NW / 2 | Gallery Pl (RD/GR/YL), Archives (GR/YL) | $$$$ | High-rise | Arena events, central to everything |
| **Mount Vernon Triangle** | NW / 2,6 | Mt Vernon Sq (GR/YL), Gallery Pl | $$$ | Newer high-rise | Convention Center adjacent |
| **The Wharf / SW Waterfront** | SW / 6 | Waterfront, L'Enfant Plaza (GR/YL, OR/BL/SV at L'Enfant) | $$$$ | New luxury + older SW towers/co-ops | Waterfront, music venues; mix of new and older, cheaper buildings |
| **Navy Yard / Capitol Riverfront** | SE / 6,8 | Navy Yard–Ballpark (GR) | $$$ | New high-rise, many concessions | Ballpark, riverwalk; game-day crowds |
| **Capitol Hill** | SE/NE / 6 | Eastern Market, Capitol South, Union Station (RD) | $$$ | Rowhouses, English basements | Hill staffers/interns; small landlords |
| **H Street / Atlas District** | NE / 6 | Union Station or NoMa (RD); DC Streetcar | $$$ | New mid-rise + rowhouses | Nightlife corridor |
| **NoMa / Union Market** | NE / 5,6 | NoMa–Gallaudet U (RD) | $$$ | New high-rise | Metropolitan Branch Trail, food hall |
| **Shaw** | NW / 1,6 | Shaw–Howard U, Mt Vernon Sq (GR/YL) | $$$ | Rowhouses, new mid-rise | Nightlife, Howard U nearby |
| **U Street** | NW / 1 | U St (GR/YL) | $$$ | Mid-rise, rowhouses | Music/nightlife; noise on weekends |
| **Adams Morgan** | NW / 1 | Woodley Park (RD) ~10–15 min walk | $$$ | Older mid-rise, rowhouses | Nightlife on 18th St; Rock Creek Park access |
| **Columbia Heights** | NW / 1 | Columbia Heights (GR/YL) | $$ | Older (often rent-controlled) buildings + new | Big-box retail, very transit-rich |
| **Mount Pleasant** | NW / 1 | Columbia Heights (GR/YL) ~10 min | $$ | Older apartment buildings, rowhouses | Quiet village feel, Rock Creek Park |
| **Bloomingdale / LeDroit Park** | NW / 1,5 | Shaw–Howard U (GR/YL) ~15 min; buses | $$$ | Victorian rowhouses | Rowhouse units, few large buildings |
| **Petworth / Park View** | NW / 1,4 | Georgia Ave–Petworth (GR/YL) | $$ | Rowhouses, some new mid-rise | Good value + Metro |
| **Brookland** | NE / 5 | Brookland–CUA (RD) | $$ | New mid-rise near station, rowhouses | Catholic University; Monroe St Market |
| **Woodley Park / Cleveland Park** | NW / 3 | Woodley Park, Cleveland Park (RD) | $$$ | Classic pre-war apartment buildings | Zoo, quieter, many rent-controlled buildings |
| **Van Ness / Forest Hills** | NW / 3 | Van Ness–UDC (RD) | $$ | Large older apartment buildings | Good value on Red Line; UDC |
| **Tenleytown / AU Park** | NW / 3 | Tenleytown–AU (RD) | $$$ | Mid-rise, single-family rentals | American University; quieter |
| **Brightwood / 16th St Heights** | NW / 4 | Buses (16th St, Georgia Ave); Takoma/Fort Totten | $$ | Older apartment buildings | Frequent 16th St buses; value |
| **Takoma** | NW / 4 | Takoma (RD) | $$ | Small buildings, houses | Small-town feel, borders MD |
| **Fort Totten** | NE / 4,5 | Fort Totten (RD/GR/YL) | $$ | Newer complexes | Three-line transfer station |
| **Anacostia / Historic Anacostia** | SE / 8 | Anacostia (GR) | $ | Historic houses, garden apartments, new buildings | Below-median rents; Anacostia Park |
| **Congress Heights** | SE / 8 | Congress Heights (GR) | $ | Garden apartments | Among the most affordable areas citywide |
| **Deanwood / Minnesota Ave / Benning** | NE / 7 | Deanwood, Minnesota Ave, Benning Rd (OR, BL/SV) | $ | Garden apartments, houses | Value; Kenilworth Aquatic Gardens |
| **Hill East** | SE / 6,7 | Stadium–Armory, Potomac Ave (OR/BL/SV) | $$ | Rowhouses, new development | Near RFK campus redevelopment |

## Commute anchors to pre-load

Common destinations the Concierge should recognize and geocode instantly:

- **Federal:** US Capitol / House & Senate office buildings, Pentagon (Arlington, VA), Federal Triangle, L'Enfant Plaza agencies, Navy Yard (NAVSEA, DOT), NoMa agencies, State Dept (Foggy Bottom), FBI, Walter Reed/NIH (Bethesda, MD).
- **Universities:** Georgetown, George Washington, Howard, American, Catholic, Gallaudet, UDC, Johns Hopkins SAIS/DC campus.
- **Hospitals:** MedStar Washington Hospital Center, GW Hospital, Children's National, MedStar Georgetown.
- **Business districts:** Downtown / K Street, Golden Triangle, Crystal City / National Landing (Arlington, VA), Rosslyn, Tysons (VA), Bethesda (MD).
- **Airports:** Reagan National (DCA), Dulles (IAD, Silver Line), BWI.

## Data the Neighborhood Analyst should attach (per listing)

- Neighborhood cluster, Ward, ANC, quadrant
- Door-to-door commute time per destination and mode (transit at weekday 8:30 am departure)
- Walking minutes to nearest 2 Metro stations; lines served
- Nearest grocery store, park, pharmacy, gym; Capital Bikeshare docks within 400 m
- Noise exposure: within 150 m of nightlife corridor, highway, rail, or under DCA approach path
- Reported incidents within 400 m, past 12 months, by category, compared to city-wide rate — with caveats ([10](10-risks-compliance-ethics.md))
- Active major construction permits within 200 m
- Flood zone status (some SW/Navy Yard/Anacostia riverfront areas)
