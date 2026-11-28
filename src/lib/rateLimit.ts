// The tools are free, so cap AI calls per visitor to protect the API budget.
// In-memory: resets on restart and is per server instance. Move to Redis/Supabase
// before scaling out.

const WINDOW_MS = 60 * 60 * 1000;
const LIMIT = Number(process.env.AI_REQUESTS_PER_HOUR ?? 60);
const hits = new Map<string, number[]>();

export function rateLimited(request: Request): Response | null {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("x-real-ip") || "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(ip, recent);
    return Response.json({ error: "You've used the AI a lot in the last hour. Please take a short break and try again later." }, { status: 429 });
  }
  recent.push(now);
  hits.set(ip, recent);
  return null;
}
