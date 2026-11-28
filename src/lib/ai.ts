import Anthropic from "@anthropic-ai/sdk";

export const MODEL = process.env.CLAUDE_MODEL ?? "claude-opus-5-5";

// Without an API key the app runs on sample responses so the flow can be demoed.
export function isMockMode(): boolean {
  return !process.env.ANTHROPIC_API_KEY || process.env.MOCK_AI === "1";
}

export class AIRefusalError extends Error {}

let client: Anthropic | null = null;

type Effort = "low" | "medium" | "high";

export async function generateJSON<T>(opts: {
  system: string;
  content: string | Anthropic.Beta.BetaContentBlockParam[];
  schema: Record<string, unknown>;
  effort?: Effort;
}): Promise<T> {
  client ??= new Anthropic();
  const response = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: opts.system,
    messages: [{ role: "user", content: opts.content }],
    output_config: {
      effort: opts.effort ?? "medium",
      format: { type: "json_schema", schema: opts.schema },
    },
  });

  if (response.stop_reason === "refusal") throw new AIRefusalError("The AI declined this request.");
  if (response.stop_reason === "max_tokens") throw new Error("The AI response was cut off.");

  const text = response.content
    .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
    .map((b) => b.text)
    .join("");
  return JSON.parse(text) as T;
}

export function errorResponse(error: unknown): Response {
  console.error(error);
  if (error instanceof AIRefusalError) {
    return Response.json({ error: "Sorry, we couldn't process this request. Please check your input and try again." }, { status: 422 });
  }
  if (error instanceof Anthropic.RateLimitError) {
    return Response.json({ error: "We're busy right now. Please try again in a minute." }, { status: 429 });
  }
  if (error instanceof Anthropic.AuthenticationError) {
    return Response.json({ error: "The AI service is not configured correctly (check the API key)." }, { status: 500 });
  }
  if (error instanceof Anthropic.APIError) {
    return Response.json({ error: "The AI service had a problem. Please try again." }, { status: 502 });
  }
  return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
}

// User-supplied text goes inside tags; prompts tell the model to treat it as data.
export function tag(name: string, value: string): string {
  return `<${name}>\n${value.trim()}\n</${name}>`;
}
