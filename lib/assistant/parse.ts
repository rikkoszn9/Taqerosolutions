import { serviceOptions, type Enquiry } from "../enquiry";

export type DemoName = "chatbot" | "leads" | "inbox";
export type Parsed = {
  text: string;
  ask: string[];
  show: (DemoName | "form")[];
  enquiry: Partial<Enquiry> | null;
};

const shows = ["chatbot", "leads", "inbox", "form"] as const;
const fillable = ["name", "business", "email", "website", "service", "message"] as const;

/** Splits an answer into the text to show and the buttons under it. Safe on half-finished answers. */
export function parseAnswer(raw: string): Parsed {
  const out: Parsed = { text: "", ask: [], show: [], enquiry: null };

  const rest = raw.replace(/\[\[\s*(ask|show|enquiry)\s*:\s*([\s\S]*?)\]\](?!\])/gi, (_all, kind: string, value: string) => {
    switch (kind.toLowerCase()) {
      case "ask":
        out.ask.push(...value.split("|").map((s) => s.trim().replace(/^["“]|["”]$/g, "")).filter((s) => s && s.length <= 60));
        break;
      case "show": {
        const name = value.trim().toLowerCase() as (typeof shows)[number];
        if (shows.includes(name) && !out.show.includes(name)) out.show.push(name);
        break;
      }
      case "enquiry":
        out.enquiry = readEnquiry(value);
    }
    return "";
  });

  // The model sometimes forgets the word "ask" or repeats it.
  const loose = rest.replace(/\[\[\s*([^[\]:{}]{2,60})\s*\]\]/g, (_all, value: string) => {
    out.ask.push(...value.split("|").map((s) => s.trim()).filter(Boolean));
    return "";
  });

  out.ask = [...new Set(out.ask.map((s) => s.replace(/^ask:\s*/i, "")).map((s) => s.charAt(0).toUpperCase() + s.slice(1)))]
    .filter(Boolean)
    .slice(0, 3);
  out.text = loose
    .replace(/\[\[[\s\S]*$/, "") // a tag that is still arriving
    .replace(/\[$/, "")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/^#+\s*/gm, "")
    .replace(/^\s*[-*]\s+/gm, "• ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return out;
}

function readEnquiry(json: string): Partial<Enquiry> | null {
  try {
    const data = JSON.parse(json) as Record<string, unknown>;
    const result: Partial<Enquiry> = {};
    for (const key of fillable) {
      const value = data[key];
      if (typeof value === "string" && value.trim() && !/^(\.\.\.|…|unknown|n\/a|not (given|provided))$/i.test(value.trim()))
        result[key] = value.trim().slice(0, 1500);
    }
    if (!result.message) return null;
    if (!(serviceOptions as readonly string[]).includes(result.service ?? "")) result.service = "Not Sure Yet";
    return result;
  } catch {
    return null;
  }
}
