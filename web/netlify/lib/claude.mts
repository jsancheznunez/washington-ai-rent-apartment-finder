// Shared server-side helpers for the Netlify Functions.
// The Anthropic API key is read from the ANTHROPIC_API_KEY environment variable
// (set it in Netlify > Site configuration > Environment variables). It never reaches the browser.
import Anthropic from "@anthropic-ai/sdk";
import promptsJson from "../generated/prompts.json";

export type AgentPrompt = { model: string; system: string };
export const prompts = promptsJson as Record<string, AgentPrompt>;

let client: Anthropic | null = null;
export function getClient(): Anthropic {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new HttpError(500, "ANTHROPIC_API_KEY is not set in the Netlify environment variables.");
  }
  // Short client timeout: Netlify ends a streaming function after about 30–60 seconds.
  client ??= new Anthropic({ maxRetries: 1, timeout: 55_000 });
  return client;
}

export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

/** Optional shared passcode: if APP_PASSCODE is set in Netlify, every request must send it. */
export function checkPasscode(req: Request): void {
  const expected = process.env.APP_PASSCODE;
  if (expected && req.headers.get("x-app-passcode") !== expected) {
    throw new HttpError(401, "Passcode required.");
  }
}

export type ChatTurn = { role: "user" | "assistant"; content: string };

const MAX_TURNS = 30;
const MAX_CHARS = 20_000;

export function validateMessages(value: unknown): ChatTurn[] {
  if (!Array.isArray(value) || value.length === 0) throw new HttpError(400, "messages must be a non-empty array.");
  const turns = value.slice(-MAX_TURNS).map((m) => {
    if (!m || (m.role !== "user" && m.role !== "assistant") || typeof m.content !== "string") {
      throw new HttpError(400, "Each message needs role 'user' or 'assistant' and string content.");
    }
    if (m.content.length > MAX_CHARS) throw new HttpError(400, `A message is longer than ${MAX_CHARS} characters.`);
    return { role: m.role, content: m.content } as ChatTurn;
  });
  while (turns.length && turns[0].role !== "user") turns.shift();
  if (!turns.length || turns[turns.length - 1].role !== "user") {
    throw new HttpError(400, "The conversation must start and end with a user message.");
  }
  return turns;
}

export function effortFor(model: string): "low" | "medium" {
  return model.includes("haiku") ? "low" : "medium";
}

/** Server-side refusal fallbacks are supported on Opus 5.5 and Sonnet 5.5, not Haiku 5.5. */
export function supportsFallbacks(model: string): boolean {
  return model === "claude-opus-5-5" || model === "claude-sonnet-5-5";
}

export function errorMessage(err: unknown): { status: number; message: string } {
  if (err instanceof HttpError) return { status: err.status, message: err.message };
  if (err instanceof Anthropic.AuthenticationError) return { status: 500, message: "The Anthropic API key was rejected. Check ANTHROPIC_API_KEY in Netlify." };
  if (err instanceof Anthropic.RateLimitError) return { status: 429, message: "Rate limited by the Anthropic API. Wait a moment and try again." };
  if (err instanceof Anthropic.BadRequestError) return { status: 400, message: `The Anthropic API rejected the request: ${err.message}` };
  if (err instanceof Anthropic.APIError) return { status: 502, message: `Anthropic API error ${err.status ?? ""}: ${err.message}` };
  return { status: 500, message: err instanceof Error ? err.message : "Unknown error" };
}
