// POST /api/route
// Body: { question: string, history?: {role, content}[] }
// The orchestrator (expert-orchestrator) picks which experts should answer and what to ask each one.
// Returns: { reason: string, experts: { name: string, question: string }[] }
import type { Config } from "@netlify/functions";
import { z } from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { HttpError, checkPasscode, errorMessage, getClient, json, prompts } from "../lib/claude.mts";
import agentsJson from "../../src/generated/agents.json";

type PublicAgent = { name: string; firstName: string; title: string; job: string; description: string };
const agents = (agentsJson as { agents: PublicAgent[] }).agents;

const NOT_ROUTABLE = new Set(["expert-orchestrator", "agent-builder"]);
const roster = agents
  .filter((a) => !NOT_ROUTABLE.has(a.name))
  .map((a) => `- ${a.name} (${a.firstName}, ${a.title}): ${a.description}`)
  .join("\n");

const RoutingPlan = z.object({
  reason: z.string().describe("One sentence on why these experts were chosen."),
  experts: z
    .array(
      z.object({
        name: z.string().describe("Exact agent name from the roster."),
        question: z.string().describe("A self-contained question for this expert, including the context it needs."),
      }),
    )
    .describe("Between 1 and 4 experts."),
});

export default async (req: Request): Promise<Response> => {
  if (req.method !== "POST") return json(405, { error: "Use POST." });
  try {
    checkPasscode(req);
    const body = await req.json().catch(() => {
      throw new HttpError(400, "Body must be JSON.");
    });
    const question = typeof body.question === "string" ? body.question.trim().slice(0, 8000) : "";
    if (!question) throw new HttpError(400, "question is required.");
    const history = Array.isArray(body.history)
      ? body.history
          .slice(-6)
          .filter((m: unknown): m is { role: string; content: string } => !!m && typeof (m as { content?: unknown }).content === "string")
          .map((m: { role: string; content: string }) => `${m.role === "assistant" ? "Team" : "User"}: ${m.content.slice(0, 2000)}`)
          .join("\n\n")
      : "";

    const orchestrator = prompts["expert-orchestrator"];
    const response = await getClient().messages.parse({
      model: orchestrator.model,
      max_tokens: 4000,
      output_config: { effort: "low", format: zodOutputFormat(RoutingPlan) },
      system: [{ type: "text", text: orchestrator.system, cache_control: { type: "ephemeral" } }],
      messages: [
        {
          role: "user",
          content:
            `Plan the expert panel for the user's latest question. Do not answer it.\n\n` +
            `Pick the smallest set of experts (1–4) that covers it, from this roster only:\n${roster}\n\n` +
            "Always include fair-housing-officer when the answer touches neighborhoods, ranking, screening or renters' traits, " +
            "and tenant-attorney for anything legal. For a renter's apartment search, prefer the product employees " +
            "(research-agent, location-agent, budget-agent, apartment-analyst, communication-agent).\n" +
            "Write each expert a self-contained question: they cannot see this conversation.\n\n" +
            (history ? `Conversation so far:\n${history}\n\n` : "") +
            `Latest question:\n${question}`,
        },
      ],
    });

    if (response.stop_reason === "refusal") throw new HttpError(422, "The orchestrator declined to route this question.");
    const plan = response.parsed_output;
    if (!plan) throw new HttpError(502, "The orchestrator did not return a routing plan.");

    const seen = new Set<string>();
    const experts = plan.experts
      .filter((e) => prompts[e.name] && !NOT_ROUTABLE.has(e.name) && !seen.has(e.name) && seen.add(e.name))
      .slice(0, 4);
    if (experts.length === 0) throw new HttpError(502, "The orchestrator did not pick any known experts.");

    return json(200, { reason: plan.reason, experts });
  } catch (err) {
    const { status, message } = errorMessage(err);
    return json(status, { error: message });
  }
};

export const config: Config = { path: "/api/route" };
