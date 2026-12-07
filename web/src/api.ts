// Browser-side calls to the Netlify Functions. No API key here: the functions hold it.
export type Turn = { role: "user" | "assistant"; content: string };
export type PanelInput = { name: string; question: string; answer: string };

const PASSCODE_KEY = "dc-experts-passcode";
export const getPasscode = () => localStorage.getItem(PASSCODE_KEY) ?? "";
export const setPasscode = (v: string) => localStorage.setItem(PASSCODE_KEY, v);

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

function headers(): HeadersInit {
  const h: Record<string, string> = { "content-type": "application/json" };
  const p = getPasscode();
  if (p) h["x-app-passcode"] = p;
  return h;
}

async function failure(res: Response): Promise<ApiError> {
  let message = `Request failed (${res.status})`;
  try {
    const body = await res.json();
    if (body?.error) message = body.error;
  } catch {
    if (res.status === 404) message = "API not found. Run the app with `netlify dev` locally, or deploy it to Netlify.";
  }
  return new ApiError(res.status, message);
}

export async function routeQuestion(
  question: string,
  history: Turn[],
  signal?: AbortSignal,
): Promise<{ reason: string; experts: { name: string; question: string }[] }> {
  const res = await fetch("/api/route", { method: "POST", headers: headers(), body: JSON.stringify({ question, history }), signal });
  if (!res.ok) throw await failure(res);
  return res.json();
}

/** Streams an agent's answer. Calls onText for each chunk; resolves with the model that served it. */
export async function streamChat(
  body: { agent: string; messages: Turn[]; mode?: "synthesize"; panel?: PanelInput[] },
  onText: (chunk: string) => void,
  signal?: AbortSignal,
): Promise<{ servedBy?: string }> {
  const res = await fetch("/api/chat", { method: "POST", headers: headers(), body: JSON.stringify(body), signal });
  if (!res.ok || !res.body) throw await failure(res);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let servedBy: string | undefined;
  let finished = false;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let nl: number;
    while ((nl = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (!line) continue;
      const ev = JSON.parse(line);
      if (ev.t === "text") onText(ev.v);
      else if (ev.t === "done") {
        servedBy = ev.servedBy;
        finished = true;
      } else if (ev.t === "error") throw new ApiError(500, ev.message);
    }
  }
  if (!finished) throw new ApiError(504, "The answer was cut off (the function may have hit Netlify's time limit). Try a narrower question.");
  return { servedBy };
}

export async function searchListings(params: Record<string, string>, signal?: AbortSignal) {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== ""));
  const h: Record<string, string> = {};
  const p = getPasscode();
  if (p) h["x-app-passcode"] = p;
  const res = await fetch(`/api/listings?${qs}`, { headers: h, signal });
  if (!res.ok) throw await failure(res);
  return (await res.json()) as import("./places").ListingsResponse;
}

export async function getBuildingFacts(address: string, signal?: AbortSignal) {
  const h: Record<string, string> = {};
  const p = getPasscode();
  if (p) h["x-app-passcode"] = p;
  const res = await fetch(`/api/property?${new URLSearchParams({ address })}`, { headers: h, signal });
  if (!res.ok) throw await failure(res);
  return (await res.json()) as import("./places").BuildingFacts;
}
