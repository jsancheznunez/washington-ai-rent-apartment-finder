import { useMemo, useRef, useState, type ReactNode } from "react";
import { ApiError, searchListings } from "./api";
import { ANYWHERE, PLACES, PROPERTY_TYPES, QUADRANTS, quadrantOf, type BuildingFacts, type Listing, type ListingsResponse } from "./places";
import Details, { factLines } from "./Details";

type Props = {
  onMenu: () => void;
  onNeedPasscode: () => void;
  passcodePrompt: ReactNode;
  /** Open the team chat with a prefilled question about a listing (not sent until the renter presses Send). */
  onAsk: (text: string) => void;
};

type Sort = "distance" | "price" | "newest" | "perSqft";

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const day = (iso?: string) => (iso ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "unknown");
const bedLabel = (b?: number) => (b == null ? "? bd" : b === 0 ? "Studio" : `${b} bd`);

function askText(l: Listing, r: ListingsResponse, b?: BuildingFacts): string {
  const facts = [
    `Address: ${l.address}`,
    `Listed rent: ${money(l.price)}/month`,
    `Bedrooms: ${l.bedrooms ?? "unknown"}, bathrooms: ${l.bathrooms ?? "unknown"}`,
    l.squareFootage ? `Size: ${l.squareFootage} sq ft` : "",
    l.propertyType ? `Type: ${l.propertyType}` : "",
    l.yearBuilt ? `Year built: ${l.yearBuilt}` : "",
    l.distanceMiles != null ? `Distance from ${r.center}: ${l.distanceMiles} mi (straight line)` : "",
    `Listed: ${day(l.listedDate)}; last seen: ${day(l.lastSeenDate)}`,
    l.office?.name || l.agent?.name ? `Listed by: ${[l.agent?.name, l.office?.name].filter(Boolean).join(", ")}` : "",
    r.medianPrice ? `Median rent of the ${r.count} results in this search: ${money(r.medianPrice)}` : "",
    `Source: ${r.source}, retrieved ${new Date(r.retrievedAt).toLocaleString("en-US")}`,
    ...(b?.found ? [`Building record (${b.source}, retrieved ${new Date(b.retrievedAt).toLocaleDateString("en-US")}): ` + factLines(b).map(([k, v]) => `${k}: ${v}`).join("; ")] : []),
  ].filter(Boolean);
  return (
    `I found this apartment in Washington, DC:\n\n${facts.map((f) => `- ${f}`).join("\n")}\n\n` +
    "Is this a good deal for the area? What would my true monthly cost and move-in cost be? " +
    "Is it likely rent controlled? Any scam warning signs? What should I ask the landlord and check on a tour?"
  );
}

export default function Search({ onMenu, onNeedPasscode, passcodePrompt, onAsk }: Props) {
  const [near, setNear] = useState("capitol");
  const [radius, setRadius] = useState("1.5");
  const [beds, setBeds] = useState("1");
  const [maxRent, setMaxRent] = useState("2000");
  const [minBaths, setMinBaths] = useState("");
  const [types, setTypes] = useState<string[]>(["Apartment"]);
  const [daysOld, setDaysOld] = useState("");
  const [quadrant, setQuadrant] = useState("");
  const [facts, setFacts] = useState<Record<string, BuildingFacts>>({});
  const [sort, setSort] = useState<Sort>("distance");
  const [result, setResult] = useState<ListingsResponse | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  async function run() {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setError("");
    try {
      const r = await searchListings(
        {
          near,
          radius: near === ANYWHERE ? "" : radius,
          beds,
          maxRent,
          minBaths,
          type: types.join("|"),
          daysOld,
        },
        controller.signal,
      );
      setResult(r);
      if (near === ANYWHERE && sort === "distance") setSort("price");
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return;
      if (err instanceof ApiError && err.status === 401) onNeedPasscode();
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }

  const sorted = useMemo(() => {
    if (!result) return [];
    const list = result.listings.filter((l) => !quadrant || (l.quadrant ?? quadrantOf(l.address)) === quadrant);
    const perSqft = (l: Listing) => (l.squareFootage ? l.price / l.squareFootage : Infinity);
    list.sort((a, b) =>
      sort === "price"
        ? a.price - b.price
        : sort === "newest"
          ? (b.listedDate ?? "").localeCompare(a.listedDate ?? "")
          : sort === "perSqft"
            ? perSqft(a) - perSqft(b)
            : (a.distanceMiles ?? 99) - (b.distanceMiles ?? 99),
    );
    return list;
  }, [result, sort, quadrant]);

  return (
    <main className="chat search-page">
      <header className="chat-header">
        <button className="icon-btn menu" onClick={onMenu} aria-label="Show menu">
          ☰
        </button>
        <span className="avatar search-icon">⌕</span>
        <div className="who">
          <div className="who-name">Search apartments</div>
          <div className="who-sub">Active long-term rental listings in Washington, DC</div>
        </div>
      </header>
      {passcodePrompt}

      <form
        className="filters"
        onSubmit={(e) => {
          e.preventDefault();
          run();
        }}
      >
        <label>
          Near
          <select value={near} onChange={(e) => setNear(e.target.value)}>
            {PLACES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
            <option value={ANYWHERE}>Anywhere in DC</option>
          </select>
        </label>
        <label>
          Within
          <select value={radius} onChange={(e) => setRadius(e.target.value)} disabled={near === ANYWHERE}>
            {["0.5", "1", "1.5", "2", "3", "5"].map((r) => (
              <option key={r} value={r}>
                {r} mi
              </option>
            ))}
          </select>
        </label>
        <label>
          Bedrooms
          <select value={beds} onChange={(e) => setBeds(e.target.value)}>
            <option value="">Any</option>
            <option value="0">Studio</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4+</option>
          </select>
        </label>
        <label>
          Max rent ($)
          <input type="number" min={300} step={50} value={maxRent} onChange={(e) => setMaxRent(e.target.value)} placeholder="Any" />
        </label>
        <label>
          Min baths
          <select value={minBaths} onChange={(e) => setMinBaths(e.target.value)}>
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="1.5">1.5+</option>
            <option value="2">2+</option>
          </select>
        </label>
        <label>
          Listed within
          <select value={daysOld} onChange={(e) => setDaysOld(e.target.value)}>
            <option value="">Any time</option>
            <option value="7">7 days</option>
            <option value="30">30 days</option>
            <option value="60">60 days</option>
          </select>
        </label>
        <label>
          Quadrant
          <select value={quadrant} onChange={(e) => setQuadrant(e.target.value)}>
            <option value="">Any</option>
            {QUADRANTS.map((q) => (
              <option key={q} value={q}>
                {{ NE: "Northeast (NE)", NW: "Northwest (NW)", SE: "Southeast (SE)", SW: "Southwest (SW)" }[q]}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="types">
          <legend>Type</legend>
          {PROPERTY_TYPES.map((t) => (
            <label key={t} className="check">
              <input
                type="checkbox"
                checked={types.includes(t)}
                onChange={(e) => setTypes((ts) => (e.target.checked ? [...ts, t] : ts.filter((x) => x !== t)))}
              />
              {t}
            </label>
          ))}
        </fieldset>
        <button type="submit" className="send" disabled={loading}>
          {loading ? "Searching…" : "Search"}
        </button>
      </form>

      <div className="messages results">
        {error && <div className="error">{error}</div>}
        {!result && !error && !loading && (
          <div className="empty">
            <h2>Find an apartment</h2>
            <p>Pick where you want to live near, your bedrooms and your budget, then press Search.</p>
            <p className="muted">
              Then use <strong>Ask the team about this one</strong> on any result to get its true cost, scam check and tour questions.
            </p>
          </div>
        )}
        {result && (
          <>
            <div className="result-bar">
              <span>
                <strong>{sorted.length}</strong> listing{sorted.length === 1 ? "" : "s"}{quadrant ? ` in ${quadrant}` : ""} {result.radiusMiles ? `within ${result.radiusMiles} mi of ${result.center}` : `in ${result.center}`}
                {result.medianPrice ? ` · median ${money(result.medianPrice)}/mo` : ""}
              </span>
              <label>
                Sort by{" "}
                <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                  {result.radiusMiles && <option value="distance">Closest</option>}
                  <option value="price">Lowest rent</option>
                  <option value="perSqft">Lowest $/sq ft</option>
                  <option value="newest">Newest</option>
                </select>
              </label>
            </div>
            <div className="muted small">
              Source: {result.source}, retrieved {new Date(result.retrievedAt).toLocaleString("en-US")}. Listings can be out of date: confirm
              availability and price with the landlord. Distances are straight-line, not walking or transit time.
            </div>
            {result.count === 0 && <div className="empty">No listings matched. Try a larger radius, a higher max rent or “Any” bedrooms.</div>}
            {result.count > 0 && sorted.length === 0 && (
              <div className="empty">
                None of the {result.count} results are in {quadrant}. Choose “Anywhere in DC” or a center point in {quadrant}, or set Quadrant to Any.
              </div>
            )}
            <div className="cards">
              {sorted.map((l) => (
                <article key={l.id} className="card">
                  <div className="card-top">
                    <div className="price">
                      {money(l.price)}
                      <span className="muted">/mo</span>
                    </div>
                    {l.distanceMiles != null && <div className="dist">{l.distanceMiles.toFixed(2)} mi</div>}
                  </div>
                  <div className="facts">
                    {bedLabel(l.bedrooms)} · {l.bathrooms ?? "?"} ba
                    {l.squareFootage ? ` · ${l.squareFootage.toLocaleString("en-US")} sq ft · $${(l.price / l.squareFootage).toFixed(2)}/sq ft` : ""}
                  </div>
                  <div className="address">{l.address}</div>
                  <div className="muted small">
                    {[l.propertyType, l.yearBuilt ? `built ${l.yearBuilt}` : "", `listed ${day(l.listedDate)}`, `last seen ${day(l.lastSeenDate)}`]
                      .filter(Boolean)
                      .join(" · ")}
                  </div>
                  {(l.agent?.name || l.office?.name) && (
                    <div className="small contact">
                      {[l.agent?.name, l.office?.name].filter(Boolean).join(" · ")}
                      {(l.agent?.phone || l.office?.phone) && <> · {l.agent?.phone ?? l.office?.phone}</>}
                    </div>
                  )}
                  {l.priceFlag && <div className="flag">⚠ {l.priceFlag}</div>}
                  <div className="card-actions">
                    <button className="send" onClick={() => onAsk(askText(l, result, facts[l.id]))}>
                      Ask the team about this one
                    </button>
                    <a
                      className="text-btn"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.address)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Map
                    </a>
                    {(l.agent?.website || l.office?.website) && (
                      <a className="text-btn" href={l.agent?.website || l.office?.website} target="_blank" rel="noreferrer">
                        Agent site
                      </a>
                    )}
                  </div>
                  <Details
                    listing={l}
                    facts={facts[l.id]}
                    onFacts={(f) => setFacts((m) => ({ ...m, [l.id]: f }))}
                    onNeedPasscode={onNeedPasscode}
                  />
                </article>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="footnote">Listings from RentCast. Never send money before touring and verifying the landlord. DC listings only.</div>
    </main>
  );
}
