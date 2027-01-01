import type { Enquiry } from "./enquiry";

export type DeliveryEnv = {
  RESEND_API_KEY?: string;
  ENQUIRY_TO_EMAIL?: string;
  ENQUIRY_FROM_EMAIL?: string;
  ENQUIRY_WEBHOOK_URL?: string;
};

/**
 * Sends an enquiry to every channel that is configured in Cloudflare.
 *
 * Email (Resend):  RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL
 * Webhook:         ENQUIRY_WEBHOOK_URL (Make, Zapier, n8n, a CRM…)
 *
 * Returns "delivered" only when at least one channel accepted it.
 */
export async function deliver(
  enquiry: Enquiry,
  env: DeliveryEnv,
): Promise<"delivered" | "failed" | "not_configured"> {
  const jobs: Promise<void>[] = [];

  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL, ENQUIRY_WEBHOOK_URL } = env;

  if (RESEND_API_KEY && ENQUIRY_TO_EMAIL && ENQUIRY_FROM_EMAIL) {
    jobs.push(
      post(
        "https://api.resend.com/emails",
        {
          from: ENQUIRY_FROM_EMAIL,
          to: [ENQUIRY_TO_EMAIL],
          reply_to: enquiry.email,
          subject: `New enquiry: ${enquiry.business} (${enquiry.service})`.replace(/\s+/g, " "),
          text: asText(enquiry),
        },
        { Authorization: `Bearer ${RESEND_API_KEY}` },
      ),
    );
  }

  if (ENQUIRY_WEBHOOK_URL) {
    jobs.push(
      post(ENQUIRY_WEBHOOK_URL, { ...enquiry, receivedAt: new Date().toISOString() }),
    );
  }

  if (jobs.length === 0) return "not_configured";

  const results = await Promise.allSettled(jobs);
  for (const result of results) {
    if (result.status === "rejected") console.error("Enquiry delivery failed:", result.reason);
  }
  return results.some((r) => r.status === "fulfilled") ? "delivered" : "failed";
}

async function post(url: string, body: unknown, headers: Record<string, string> = {}) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`${new URL(url).hostname} answered ${response.status}`);
}

function asText(e: Enquiry) {
  return [
    `Name: ${e.name}`,
    `Business: ${e.business}`,
    `Email: ${e.email}`,
    `Website: ${e.website || "Not given"}`,
    `Service: ${e.service}`,
    `Budget: ${e.budget || "Not given"}`,
    "",
    "What they want to automate:",
    e.message,
    "",
    "Additional information:",
    e.additional || "None",
  ].join("\n");
}
