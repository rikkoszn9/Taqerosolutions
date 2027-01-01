const MAX_BYTES = 250_000;
const MAX_TEXT = 3_200;

/** The last website a visitor mentioned. Ignores email addresses and bare IP addresses. */
export function findWebsite(messages: string[], ownHost: string): string | null {
  for (const text of [...messages].reverse()) {
    const matches = text.matchAll(/(?<![@\w.-])(?:https?:\/\/)?((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24})(?::\d+)?(\/[^\s<>"')\]]*)?(?![\w@])/gi);
    for (const m of matches) {
      const host = m[1].toLowerCase();
      if (host.replace(/^www\./, "") === ownHost.replace(/^www\./, "")) continue;
      if (/\.(local|internal|localhost|test|invalid|js|ts|md|pdf|jpg|png|docx?|xlsx?|csv|txt)$/.test(host)) continue;
      const path = (m[2] ?? "/").replace(/[.,!?;:]+$/, "").split(/[?#]/)[0];
      return `https://${host}${path || "/"}`;
    }
  }
  return null;
}

/** Reads the public text of a page, or null if that isn't possible. */
export async function readWebsite(url: string): Promise<string | null> {
  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; TaqeroAssistant/1.0; +https://taqerosolutions.com)", Accept: "text/html,application/xhtml+xml,*/*;q=0.8", "Accept-Language": "en,de;q=0.7" },
      signal: AbortSignal.timeout(5_000),
    });
    if (!response.ok) console.warn(`Website ${new URL(url).host} answered ${response.status}`);
    if (!response.ok || !response.body || !/text\/html/i.test(response.headers.get("Content-Type") ?? "")) {
      await response.body?.cancel();
      return null;
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let html = "";
    let size = 0;
    while (size < MAX_BYTES) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      html += decoder.decode(value, { stream: true });
    }
    await reader.cancel().catch(() => {});
    return toText(html) || null;
  } catch (error) {
    console.warn("Website could not be read:", error instanceof Error ? error.message : error);
    return null;
  }
}

export function toText(html: string): string {
  const title = html.match(/<title[^>]*>([^<]*)/i)?.[1] ?? "";
  const description = html.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)/i)?.[1] ?? "";
  const body = html
    .replace(/<(script|style|noscript|svg|template|head)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]*>/g, " ");
  return `${title}\n${description}\n${body}`
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#(\d+);/g, (_a, n: string) => (Number(n) < 0x110000 ? String.fromCodePoint(Number(n)) : " "))
    .replace(/&[a-z]+;/gi, " ")
    .replace(/[^\S\n]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim()
    .slice(0, MAX_TEXT);
}
