// Search centers for the listing search. Used by the browser (dropdown) and the listings function.
// Coordinates are approximate center points (rounded to ~10 m), chosen as commute anchors, not as neighborhood boundaries.
export type Place = { id: string; label: string; lat: number; lon: number };

export const PLACES: Place[] = [
  { id: "capitol", label: "U.S. Capitol", lat: 38.8899, lon: -77.0091 },
  { id: "union-station", label: "Union Station", lat: 38.8973, lon: -77.0063 },
  { id: "eastern-market", label: "Eastern Market Metro", lat: 38.8846, lon: -76.996 },
  { id: "navy-yard", label: "Navy Yard–Ballpark Metro", lat: 38.8765, lon: -77.0054 },
  { id: "noma", label: "NoMa–Gallaudet U Metro", lat: 38.907, lon: -77.003 },
  { id: "metro-center", label: "Metro Center", lat: 38.8983, lon: -77.0281 },
  { id: "dupont", label: "Dupont Circle", lat: 38.9096, lon: -77.0434 },
  { id: "foggy-bottom", label: "Foggy Bottom–GWU Metro", lat: 38.9009, lon: -77.0505 },
  { id: "columbia-heights", label: "Columbia Heights Metro", lat: 38.9284, lon: -77.0326 },
];

export const ANYWHERE = "anywhere";

export const PROPERTY_TYPES = ["Apartment", "Condo", "Townhouse", "Single Family", "Multi-Family"] as const;

export const QUADRANTS = ["NE", "NW", "SE", "SW"] as const;
export type Quadrant = (typeof QUADRANTS)[number];

/** DC addresses carry their quadrant after the street name, e.g. "235 F St NE, Washington, DC". */
export function quadrantOf(address: string): Quadrant | undefined {
  const street = address.split(",")[0] ?? "";
  const m = street.match(/\b(NE|NW|SE|SW)\b/i);
  return m ? (m[1].toUpperCase() as Quadrant) : undefined;
}

/** Straight-line distance in miles. */
export function milesBetween(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const r = 3958.8;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * r * Math.asin(Math.sqrt(a));
}

/** What the listings function returns for each apartment. */
export type Listing = {
  id: string;
  address: string;
  zipCode?: string;
  quadrant?: Quadrant;
  latitude?: number;
  longitude?: number;
  propertyType?: string;
  bedrooms?: number;
  bathrooms?: number;
  squareFootage?: number;
  yearBuilt?: number;
  price: number;
  listedDate?: string;
  lastSeenDate?: string;
  daysOnMarket?: number;
  distanceMiles?: number;
  agent?: { name?: string; phone?: string; email?: string; website?: string };
  office?: { name?: string; phone?: string; email?: string; website?: string };
  /** Set when the rent is far below similar results in this search. */
  priceFlag?: string;
};

export type ListingsResponse = {
  source: string;
  retrievedAt: string;
  center: string;
  radiusMiles?: number;
  count: number;
  medianPrice?: number;
  listings: Listing[];
};

/** Building facts from the public property record (no owner names or mailing addresses). */
export type BuildingFacts = {
  found: boolean;
  lookedUp: string;
  source: string;
  retrievedAt: string;
  recordAddress?: string;
  propertyType?: string;
  yearBuilt?: number;
  unitCount?: number;
  floorCount?: number;
  squareFootage?: number;
  lotSize?: number;
  zoning?: string;
  architectureType?: string;
  exteriorType?: string;
  cooling?: string;
  heating?: string;
  parking?: string;
  pool?: boolean;
  hoaFee?: number;
  lastSaleDate?: string;
  lastSalePrice?: number;
  taxAssessment?: { year: number; amount: number };
  propertyTax?: { year: number; amount: number };
  ownerType?: string;
  ownerOccupied?: boolean;
};
