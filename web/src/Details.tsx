import { useState } from "react";
import { ApiError, getBuildingFacts } from "./api";
import type { BuildingFacts, Listing } from "./places";

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const date = (iso?: string) => (iso ? new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : undefined);

/** Building facts as plain lines, for the panel and for "Ask the team about this one". */
export function factLines(b: BuildingFacts): [string, string][] {
  const rows: [string, string | undefined][] = [
    ["Property type", b.propertyType],
    ["Year built", b.yearBuilt?.toString()],
    ["Units in building", b.unitCount?.toString()],
    ["Floors", b.floorCount?.toString()],
    ["Building size", b.squareFootage ? `${b.squareFootage.toLocaleString("en-US")} sq ft` : undefined],
    ["Lot size", b.lotSize ? `${b.lotSize.toLocaleString("en-US")} sq ft` : undefined],
    ["Zoning", b.zoning],
    ["Style", [b.architectureType, b.exteriorType].filter(Boolean).join(", ") || undefined],
    ["Heating", b.heating],
    ["Cooling", b.cooling],
    ["Parking", b.parking],
    ["Pool", b.pool === undefined ? undefined : b.pool ? "Yes" : "No"],
    ["HOA fee", b.hoaFee ? `${money(b.hoaFee)}/month` : undefined],
    ["Last sale", b.lastSaleDate ? [date(b.lastSaleDate), b.lastSalePrice ? money(b.lastSalePrice) : ""].filter(Boolean).join(" · ") : undefined],
    ["Tax assessment", b.taxAssessment ? `${money(b.taxAssessment.amount)} (${b.taxAssessment.year})` : undefined],
    ["Property tax", b.propertyTax ? `${money(b.propertyTax.amount)} (${b.propertyTax.year})` : undefined],
    ["Owner type", b.ownerType],
    ["Owner lives there", b.ownerOccupied === undefined ? undefined : b.ownerOccupied ? "Yes" : "No"],
  ];
  return rows.filter((r): r is [string, string] => !!r[1]);
}

type Props = {
  listing: Listing;
  facts?: BuildingFacts;
  onFacts: (f: BuildingFacts) => void;
  onNeedPasscode: () => void;
};

export default function Details({ listing, facts, onFacts, onNeedPasscode }: Props) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const street = listing.address.split(",")[0];
  const q = encodeURIComponent(listing.address);

  async function load() {
    setLoading(true);
    setError("");
    try {
      onFacts(await getBuildingFacts(listing.address));
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) onNeedPasscode();
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="details">
      <button className="details-toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? "▾" : "▸"} Apartment details
      </button>
      {open && (
        <div className="details-body">
          <div className="details-section">
            <div className="details-label">Find the ad (photos, description, amenities, fees)</div>
            <div className="details-links">
              <a href={`https://www.zillow.com/homes/${q}_rb/`} target="_blank" rel="noreferrer">
                Zillow
              </a>
              <a href={`https://www.google.com/search?q=${encodeURIComponent(`site:apartments.com "${street}" Washington DC`)}`} target="_blank" rel="noreferrer">
                Apartments.com
              </a>
              <a href={`https://www.google.com/search?q=${encodeURIComponent(`"${street}" Washington DC apartment for rent`)}`} target="_blank" rel="noreferrer">
                Google
              </a>
            </div>
          </div>

          <div className="details-section">
            <div className="details-label">Building facts (public property record)</div>
            {!facts && (
              <button className="text-btn" onClick={load} disabled={loading}>
                {loading ? "Looking up…" : "Load building facts (uses 1 RentCast request)"}
              </button>
            )}
            {error && <div className="error">{error}</div>}
            {facts && !facts.found && <div className="muted small">No property record found for {facts.lookedUp}.</div>}
            {facts?.found && (
              <>
                <dl className="facts-list">
                  {factLines(facts).map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="muted small">
                  Record for {facts.recordAddress ?? facts.lookedUp}. Source: {facts.source}, retrieved {new Date(facts.retrievedAt).toLocaleDateString("en-US")}.
                  These describe the building, not necessarily this unit. Year built, unit count and owner type help the team estimate rent control.
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
