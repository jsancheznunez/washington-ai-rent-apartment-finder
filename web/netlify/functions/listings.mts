// GET /api/listings?near=capitol&radius=1.5&beds=1&maxRent=2000&minBaths=1&type=Apartment|Condo&daysOld=60
// Searches active long-term rental listings in Washington, DC through the RentCast API.
// The RentCast key comes from the RENTCAST_API_KEY environment variable and never reaches the browser.
import type { Config } from "@netlify/functions";
import { HttpError, checkPasscode, json } from "../lib/claude.mts";
import { ANYWHERE, PLACES, PROPERTY_TYPES, milesBetween, quadrantOf, type Listing, type ListingsResponse } from "../../src/places.ts";

const RENTCAST_URL = "https://api.rentcast.io/v1/listings/rental/long-term";
const MAX_RESULTS = 500; // RentCast's maximum per request; one request either way

type RentCastContact = { name?: string; phone?: string; email?: string; website?: string };
type RentCastListing = {
  id: string;
  formattedAddress?: string;
  addressLine1?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  latitude?: number;
  longitude?: number;
  propertyType?: string;
  bedrooms?: number;
  bathrooms?: number;
  squareFootage?: number;
  yearBuilt?: number;
  status?: string;
  price?: number;
  listedDate?: string;
  lastSeenDate?: string;
  daysOnMarket?: number;
  listingAgent?: RentCastContact;
  listingOffice?: RentCastContact;
};

function num(value: string | null, min: number, max: number): number | undefined {
  if (value === null || value === "") return undefined;
  const n = Number(value);
  if (!Number.isFinite(n) || n < min || n > max) throw new HttpError(400, `Invalid number: ${value}`);
  return n;
}

function median(values: number[]): number | undefined {
  if (!values.length) return undefined;
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

export default async (req: Request): Promise<Response> => {
  if (req.method !== "GET") return json(405, { error: "Use GET." });
  try {
    checkPasscode(req);
    const key = process.env.RENTCAST_API_KEY;
    if (!key) {
      throw new HttpError(
        503,
        "Listing search isn't connected yet: add a RENTCAST_API_KEY environment variable in Netlify (marked secret), then redeploy.",
      );
    }

    const q = new URL(req.url).searchParams;
    const near = q.get("near") || "capitol";
    const place = PLACES.find((p) => p.id === near);
    if (!place && near !== ANYWHERE) throw new HttpError(400, `Unknown search center: ${near}`);
    const radius = num(q.get("radius"), 0.25, 10) ?? 1.5;
    const beds = num(q.get("beds"), 0, 6);
    const maxRent = num(q.get("maxRent"), 300, 50_000);
    const minBaths = num(q.get("minBaths"), 1, 5);
    const daysOld = num(q.get("daysOld"), 1, 365);
    const types = (q.get("type") ?? "")
      .split("|")
      .filter((t) => (PROPERTY_TYPES as readonly string[]).includes(t));

    const params = new URLSearchParams({ status: "Active", limit: String(MAX_RESULTS) });
    if (place) {
      params.set("latitude", String(place.lat));
      params.set("longitude", String(place.lon));
      params.set("radius", String(radius));
    } else {
      params.set("city", "Washington");
      params.set("state", "DC");
    }
    if (beds !== undefined) params.set("bedrooms", beds >= 4 ? "4:*" : String(beds));
    if (maxRent !== undefined) params.set("price", `*:${maxRent}`);
    if (minBaths !== undefined) params.set("bathrooms", `${minBaths}:*`);
    if (daysOld !== undefined) params.set("daysOld", `*:${daysOld}`);
    if (types.length) params.set("propertyType", types.join("|"));

    const res = await fetch(`${RENTCAST_URL}?${params}`, {
      headers: { "X-Api-Key": key, Accept: "application/json" },
      signal: AbortSignal.timeout(20_000),
    });
    if (res.status === 401 || res.status === 403) throw new HttpError(502, "RentCast rejected the API key. Check RENTCAST_API_KEY in Netlify.");
    if (res.status === 429) throw new HttpError(429, "RentCast request limit reached. Try again later or check your RentCast plan.");
    if (!res.ok) throw new HttpError(502, `RentCast returned an error (${res.status}).`);
    const raw = (await res.json()) as RentCastListing[];
    if (!Array.isArray(raw)) throw new HttpError(502, "Unexpected response from RentCast.");

    // DC only: a radius search near the city line can include Maryland or Virginia, which have different laws.
    const listings: Listing[] = raw
      .filter((r) => r.state === "DC" && typeof r.price === "number" && r.price > 0)
      .map((r) => ({
        id: r.id,
        address: r.formattedAddress ?? r.addressLine1 ?? r.id,
        zipCode: r.zipCode,
        quadrant: quadrantOf(r.formattedAddress ?? r.addressLine1 ?? ""),
        latitude: r.latitude,
        longitude: r.longitude,
        propertyType: r.propertyType,
        bedrooms: r.bedrooms,
        bathrooms: r.bathrooms,
        squareFootage: r.squareFootage,
        yearBuilt: r.yearBuilt,
        price: r.price!,
        listedDate: r.listedDate,
        lastSeenDate: r.lastSeenDate,
        daysOnMarket: r.daysOnMarket,
        distanceMiles:
          place && r.latitude != null && r.longitude != null
            ? Math.round(milesBetween(place.lat, place.lon, r.latitude, r.longitude) * 100) / 100
            : undefined,
        agent: r.listingAgent,
        office: r.listingOffice,
      }));

    // Scam-detection signal: rent far below other results with the same bedroom count (needs 5+ comparables).
    const byBeds = new Map<number, number[]>();
    for (const l of listings) if (l.bedrooms != null) byBeds.set(l.bedrooms, [...(byBeds.get(l.bedrooms) ?? []), l.price]);
    for (const l of listings) {
      const comps = l.bedrooms != null ? byBeds.get(l.bedrooms)! : [];
      const m = comps.length >= 5 ? median(comps) : undefined;
      if (m && l.price < 0.7 * m) {
        l.priceFlag = `Rent is ${Math.round((1 - l.price / m) * 100)}% below the median ($${Math.round(m)}) of similar results here. That can be a real deal or a scam: tour in person and never pay before seeing the unit and verifying the owner.`;
      }
    }

    const body: ListingsResponse = {
      source: "RentCast API (active long-term rental listings)",
      retrievedAt: new Date().toISOString(),
      center: place ? place.label : "All of Washington, DC",
      radiusMiles: place ? radius : undefined,
      count: listings.length,
      medianPrice: median(listings.map((l) => l.price)),
      listings,
    };
    return new Response(JSON.stringify(body), {
      status: 200,
      headers: {
        "content-type": "application/json",
        "cache-control": "no-store",
        // Cache identical searches at Netlify's edge for 6 hours to save RentCast requests.
        "netlify-cdn-cache-control": "public, durable, s-maxage=21600, stale-while-revalidate=3600",
        "netlify-vary": "query,header=x-app-passcode",
      },
    });
  } catch (err) {
    if (err instanceof HttpError) return json(err.status, { error: err.message });
    const message = (err as Error)?.name === "TimeoutError" ? "RentCast took too long to answer. Try again." : "Listing search failed.";
    return json(502, { error: message });
  }
};

export const config: Config = { path: "/api/listings" };
