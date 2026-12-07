// GET /api/property?address=350 G St SW, Apt N414, Washington, DC 20024
// Looks up the building's public property record through RentCast (one request) and returns
// building facts only. Owner names and mailing addresses are deliberately left out (privacy).
import type { Config } from "@netlify/functions";
import { HttpError, checkPasscode, json } from "../lib/claude.mts";
import type { BuildingFacts } from "../../src/places.ts";

const RENTCAST_URL = "https://api.rentcast.io/v1/properties";

type Yearly = Record<string, { year?: number; value?: number; total?: number }>;
type RentCastProperty = {
  formattedAddress?: string;
  state?: string;
  propertyType?: string;
  bedrooms?: number;
  bathrooms?: number;
  squareFootage?: number;
  lotSize?: number;
  yearBuilt?: number;
  zoning?: string;
  lastSaleDate?: string;
  lastSalePrice?: number;
  hoa?: { fee?: number };
  features?: {
    architectureType?: string;
    cooling?: boolean;
    coolingType?: string;
    heating?: boolean;
    heatingType?: string;
    garage?: boolean;
    garageSpaces?: number;
    garageType?: string;
    pool?: boolean;
    floorCount?: number;
    roomCount?: number;
    unitCount?: number;
    exteriorType?: string;
  };
  taxAssessments?: Yearly;
  propertyTaxes?: Yearly;
  owner?: { type?: string };
  ownerOccupied?: boolean;
};

/** "350 G St SW, Apt N414, Washington, DC 20024" -> "350 G St SW, Washington, DC, 20024" (building address, no unit). */
export function buildingAddress(address: string): string {
  const parts = address.split(",").map((p) => p.trim()).filter(Boolean);
  if (parts.length < 3) throw new HttpError(400, "Address must look like: Street, City, DC Zip");
  const last = parts[parts.length - 1].match(/^([A-Z]{2})\s+(\d{5})$/);
  if (!last || last[1] !== "DC") throw new HttpError(400, "Only Washington, DC addresses are supported.");
  return `${parts[0]}, ${parts[parts.length - 2]}, ${last[1]}, ${last[2]}`;
}

function latest(y?: Yearly): { year: number; amount: number } | undefined {
  if (!y) return undefined;
  const years = Object.keys(y).sort();
  const e = years.length ? y[years[years.length - 1]] : undefined;
  const amount = e?.value ?? e?.total;
  return e && amount != null ? { year: e.year ?? Number(years[years.length - 1]), amount } : undefined;
}

export default async (req: Request): Promise<Response> => {
  if (req.method !== "GET") return json(405, { error: "Use GET." });
  try {
    checkPasscode(req);
    const key = process.env.RENTCAST_API_KEY;
    if (!key) throw new HttpError(503, "Building facts need a RENTCAST_API_KEY environment variable in Netlify.");
    const raw = new URL(req.url).searchParams.get("address") ?? "";
    if (!raw || raw.length > 200) throw new HttpError(400, "address is required.");
    const address = buildingAddress(raw);

    const res = await fetch(`${RENTCAST_URL}?${new URLSearchParams({ address })}`, {
      headers: { "X-Api-Key": key, Accept: "application/json" },
      signal: AbortSignal.timeout(20_000),
    });
    if (res.status === 401 || res.status === 403) throw new HttpError(502, "RentCast rejected the API key. Check RENTCAST_API_KEY in Netlify.");
    if (res.status === 429) throw new HttpError(429, "RentCast request limit reached. Try again later or check your RentCast plan.");
    if (res.status === 404) return ok({ found: false, lookedUp: address, source: SOURCE, retrievedAt: new Date().toISOString() });
    if (!res.ok) throw new HttpError(502, `RentCast returned an error (${res.status}).`);
    const list = (await res.json()) as RentCastProperty[];
    const p = Array.isArray(list) ? list.find((x) => x.state === "DC") : undefined;
    if (!p) return ok({ found: false, lookedUp: address, source: SOURCE, retrievedAt: new Date().toISOString() });

    const f = p.features ?? {};
    const facts: BuildingFacts = {
      found: true,
      lookedUp: address,
      source: SOURCE,
      retrievedAt: new Date().toISOString(),
      recordAddress: p.formattedAddress,
      propertyType: p.propertyType,
      yearBuilt: p.yearBuilt,
      unitCount: f.unitCount,
      floorCount: f.floorCount,
      squareFootage: p.squareFootage,
      lotSize: p.lotSize,
      zoning: p.zoning,
      architectureType: f.architectureType,
      exteriorType: f.exteriorType,
      cooling: f.cooling === undefined ? undefined : f.cooling ? f.coolingType || "Yes" : "None listed",
      heating: f.heating === undefined ? undefined : f.heating ? f.heatingType || "Yes" : "None listed",
      parking: f.garage === undefined ? undefined : f.garage ? [f.garageType || "Garage", f.garageSpaces ? `${f.garageSpaces} spaces` : ""].filter(Boolean).join(", ") : "None listed",
      pool: f.pool,
      hoaFee: p.hoa?.fee,
      lastSaleDate: p.lastSaleDate,
      lastSalePrice: p.lastSalePrice,
      taxAssessment: latest(p.taxAssessments),
      propertyTax: latest(p.propertyTaxes),
      ownerType: p.owner?.type,
      ownerOccupied: p.ownerOccupied,
    };
    return ok(facts);
  } catch (err) {
    if (err instanceof HttpError) return json(err.status, { error: err.message });
    const message = (err as Error)?.name === "TimeoutError" ? "RentCast took too long to answer. Try again." : "Building lookup failed.";
    return json(502, { error: message });
  }
};

const SOURCE = "RentCast property records (public records)";

function ok(body: BuildingFacts): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      "content-type": "application/json",
      "cache-control": "no-store",
      // Building records change rarely: cache identical lookups at Netlify's edge for 7 days.
      "netlify-cdn-cache-control": "public, durable, s-maxage=604800, stale-while-revalidate=86400",
      "netlify-vary": "query,header=x-app-passcode",
    },
  });
}

export const config: Config = { path: "/api/property" };
