import { deliver, type DeliveryEnv } from "../lib/deliver";
import { normalise, validate } from "../lib/enquiry";
import { handleAssistant, type AssistantEnv } from "./assistant";

/**
 * Runs on Cloudflare. Pages are served as static files; only /api/ requests
 * reach this code (see "run_worker_first" in wrangler.jsonc).
 */
type Env = DeliveryEnv & AssistantEnv & { ASSETS: { fetch(request: Request): Promise<Response> } };

const MAX_BODY = 50_000;

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/enquiry") return handleEnquiry(request, env);
    if (pathname === "/api/assistant") return handleAssistant(request, env);
    if (pathname.startsWith("/api/")) return Response.json({ code: "not_found" }, { status: 404 });
    return env.ASSETS.fetch(request);
  },
};

export default worker;

async function handleEnquiry(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST")
    return Response.json({ code: "method" }, { status: 405, headers: { Allow: "POST" } });

  let body: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY) return Response.json({ code: "too_large" }, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return Response.json({ code: "invalid" }, { status: 400 });
  }

  // Hidden field that people never see. Only automated submissions fill it in.
  if (typeof body === "object" && body !== null && "contact_ref" in body && body.contact_ref) {
    return Response.json({ code: "rejected" }, { status: 400 });
  }

  const enquiry = normalise(body);
  const errors = validate(enquiry);
  if (Object.keys(errors).length > 0)
    return Response.json({ code: "invalid", errors }, { status: 422 });

  const result = await deliver(enquiry, env);
  const status = { delivered: 200, not_configured: 503, failed: 502 }[result];
  return Response.json({ code: result }, { status });
}
