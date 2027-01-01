/**
 * The conversation behind the chatbot demo. It is scripted: it recognises
 * words and fills in an enquiry step by step, entirely in the browser.
 * Brightside Cleaning is made up.
 */

export const slotOrder = ["service", "size", "frequency", "area", "day", "name", "contact"] as const;
export type Slot = (typeof slotOrder)[number];
type Slots = Partial<Record<Slot, string>>;

export const slotLabels: Record<Slot, string> = {
  service: "Service",
  size: "Size",
  frequency: "How often",
  area: "Area",
  day: "Preferred time",
  name: "Name",
  contact: "Contact",
};

export type ChatState = {
  slots: Slots;
  pending: Slot | "confirm" | "change" | null;
  booking: boolean;
  quoted: boolean;
  /** Whether it has already offered to work out a price. */
  offered: boolean;
  done: boolean;
  /** What the assistant thinks the customer wants, and what it does next. */
  understood: string;
  nextStep: string;
};

export type Turn = { texts: string[]; state: ChatState; suggestions: string[]; confirmed?: boolean };

const SAMPLE = "Use sample details";
const starters = [
  "How much does a cleaning cost?",
  "Do you bring your own supplies?",
  "Which areas do you cover?",
  "Can I book a cleaning?",
  "Do you offer recurring cleaning?",
];

export const opening: Turn = {
  texts: [
    "Hi, welcome to Brightside Cleaning! I can answer questions, work out a price or arrange a visit. What can I help you with?",
  ],
  state: {
    slots: {},
    pending: null,
    booking: false,
    quoted: false,
    offered: false,
    done: false,
    understood: "Waiting for the first message",
    nextStep: "Welcome the visitor",
  },
  suggestions: starters,
};

const questions: Record<Slot, { ask: (s: Slots) => string; chips: (s: Slots) => string[] }> = {
  service: {
    ask: () => "What kind of cleaning do you need?",
    chips: () => ["Home cleaning", "Deep cleaning", "Move-out cleaning", "Office cleaning"],
  },
  size: {
    ask: (s) => (isOffice(s) ? "Roughly how big is the office?" : "How many bedrooms does your home have?"),
    chips: (s) =>
      isOffice(s)
        ? ["Up to 50 m²", "50 to 150 m²", "Over 150 m²"]
        : ["Studio", "1 bedroom", "2 bedrooms", "3 bedrooms", "4 bedrooms"],
  },
  frequency: {
    ask: () => "How often would you like us to come?",
    chips: () => ["Every week", "Every two weeks", "Once a month", "Just once"],
  },
  area: {
    ask: () => "Which part of town are you in?",
    chips: () => ["Old Town", "Riverside", "Northgate", "Lakeside"],
  },
  day: {
    ask: () => "When would suit you best? These times are free next week.",
    chips: () => ["Tuesday morning", "Wednesday afternoon", "Friday morning"],
  },
  name: {
    ask: () => "What name should I put on the enquiry? It’s only a demo, so feel free to invent one.",
    chips: () => [SAMPLE],
  },
  contact: {
    ask: () => "And an email or phone number for the confirmation? A made-up one is fine here.",
    chips: () => [SAMPLE],
  },
};

const isOffice = (s: Slots) => s.service === "Office cleaning";
const isRegular = (s: Slots) => s.frequency === "Every week" || s.frequency === "Every two weeks";

/** Hours and price per visit, or null when a quote needs a visit first. */
export function estimate(s: Slots): { hours: number; price: number } | null {
  if (!s.size || isOffice(s)) return null;
  const rooms = s.size === "Studio" ? 0 : Number.parseInt(s.size, 10);
  const base = [2, 2.5, 3, 4, 5][Math.min(rooms, 4)];
  const factor = s.service === "Deep cleaning" ? 1.5 : s.service === "Move-out cleaning" ? 2 : 1;
  const hours = base * factor;
  return { hours, price: Math.round(hours * (isRegular(s) ? 31 : 34)) };
}

const numbers: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };
const capitalise = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

function extract(text: string, state: ChatState): Slots {
  const t = text.toLowerCase();
  const { pending } = state;
  const found: Slots = {};

  if (/deep|spring clean/.test(t)) found.service = "Deep cleaning";
  else if (/end of (tenancy|lease)|mov(e|ing)[- ]?out/.test(t)) found.service = "Move-out cleaning";
  else if (/\boffice|\bshop\b|commercial/.test(t)) found.service = "Office cleaning";
  else if (/(home|house|flat|apartment|regular|normal|standard) clean/.test(t) || (pending === "service" && /home|house|flat|apartment|regular|normal|standard/.test(t)))
    found.service = "Home cleaning";

  const rooms = t.match(/\b(\d{1,2}|one|two|three|four|five|six)[\s-]*(bed|room)/);
  const bare = pending === "size" ? t.match(/^\D*?\b(\d{1,2}|one|two|three|four|five|six)\b/) : null;
  if (pending === "size" && isOffice(state.slots)) {
    if (/\d|small|medium|large|big/.test(t) && t.length < 40) found.size = capitalise(text);
  } else if (/\bstudio\b/.test(t)) found.size = "Studio";
  else if (rooms || bare) {
    const raw = (rooms ?? bare)![1];
    const n = numbers[raw] ?? Number(raw);
    if (n > 0 && n <= 12) found.size = `${n} ${n === 1 ? "bedroom" : "bedrooms"}`;
  }

  if (/(every|each) (two|2|other|second) weeks?|fortnight|bi-?weekly/.test(t)) found.frequency = "Every two weeks";
  else if (/(every|each|a) month|monthly/.test(t)) found.frequency = "Once a month";
  else if (/(every|each|a) week|weekly/.test(t)) found.frequency = "Every week";
  else if (/one[- ]?off|one[- ]time|just once|only once/.test(t) || (pending === "frequency" && /\bonce\b/.test(t)))
    found.frequency = "Just once";

  const area = t.match(/old town|riverside|northgate|lakeside/);
  if (area) found.area = area[0].replace(/\b\w/g, (c) => c.toUpperCase());
  else if (pending === "area" && !t.includes("?") && t.length < 50 && /[a-z]{2}/.test(t))
    found.area = capitalise(text.replace(/^(i live in|i’m in|i'm in|i am in|in|near)\s+/i, "").replace(/[.!]$/, ""));

  if (pending === "day" || pending === "confirm" || /\b(book|come|need|want|visit)\b/.test(t)) {
    const day = t.match(/monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow/);
    const part = t.match(/morning|afternoon|\b\d{1,2}([:.]\d{2})?\s?(am|pm)\b|\b\d{1,2}:\d{2}\b/);
    if (day) found.day = capitalise(day[0]) + (part ? ` ${part[0]}` : "");
  }

  const contact = text.match(/[^\s@,]+@[^\s@,]+\.[a-z]{2,}/i) ?? text.match(/\+?\d[\d\s()/-]{6,}\d/);
  if (contact) found.contact = contact[0].trim();

  const said = text.match(/my name is ([\p{L}'’-]+(?: [\p{L}'’-]+)?)/iu);
  if (said) found.name = said[1];
  else if (pending === "name" && !contact && !/[?\d@]/.test(text) && text.length < 50)
    found.name = text.replace(/^(i am|i’m|i'm|it’s|it's|this is)\s+/i, "").replace(/[.!]$/, "");

  return found;
}

type Topic = { match: RegExp; understood: string; text: (s: Slots) => string };

const topics: Topic[] = [
  {
    match: /price|cost|how much|expensive|\brates?\b|charge|quote|estimate/,
    understood: "Wants to know the price",
    text: (s) => {
      if (isOffice(s)) return "Offices are priced after a short visit, so you only pay for what you need.";
      const e = estimate(s);
      return e
        ? `For ${s.size!.toLowerCase()}, expect about ${e.hours} hours, so around €${e.price} a visit.`
        : "Cleaning is €34 an hour, or €31 if we come every week or every two weeks. There’s a two-hour minimum.";
    },
  },
  {
    match: /suppl|product|equipment|vacuum|hoover|\bbring\b/,
    understood: "Asking about supplies",
    text: () => "Yes, we bring all products and equipment at no extra cost. If you’d rather we use yours, just leave them out.",
  },
  {
    match: /recurring|regularly|every week|weekly|subscription|same (person|cleaner)/,
    understood: "Interested in regular visits",
    text: () => "Yes. You can have us every week, every two weeks or once a month. Weekly and two-weekly visits cost €31 an hour instead of €34, and you can pause any time.",
  },
  {
    match: /area|where|cover|location|city|come to\b|travel|\bfar\b/,
    understood: "Checking the service area",
    text: () => "We cover Old Town, Riverside, Northgate and Lakeside, plus villages within 20 km.",
  },
  {
    match: /open|hours|weekend|saturday|sunday|available|availability|how soon|when can|free (time|slot)|tomorrow/,
    understood: "Asking about availability",
    text: () => "We clean Monday to Saturday, 08:00 to 18:00. The next free times are Tuesday morning, Wednesday afternoon and Friday morning.",
  },
  {
    match: /\b(pets?|dogs?|cats?|animals?)\b|allerg/,
    understood: "Has pets or allergies",
    text: () => "No problem at all. Mention it in the enquiry and we’ll use pet-safe, low-allergen products.",
  },
  {
    match: /cancel|contract|reschedul|refund|notice|commit/,
    understood: "Checking the conditions",
    text: () => "There’s no contract. You can move or cancel a visit free of charge up to 24 hours before.",
  },
  {
    match: /service|what do you (do|offer)|window|oven|ironing|types? of/,
    understood: "Exploring the services",
    text: () => "We do home cleaning, deep cleaning, move-out cleaning and offices. Windows and ovens can be added to any visit.",
  },
  {
    match: /are you (a )?(real|human|robot|bot|ai)|chatbot/,
    understood: "Asking who they’re talking to",
    text: () => "I’m a virtual assistant, and this demo runs on prepared answers. I can pass you to a person whenever you like.",
  },
];

const nextSlot = (s: Slots) => slotOrder.find((slot) => !s[slot]);

export function reply(input: string, before: ChatState): Turn {
  const text = input.trim();
  const t = text.toLowerCase();
  // A new booking after a finished one starts from a clean sheet.
  const again = before.done && /\bbook|another|start again/.test(t);
  const base: ChatState = again ? { ...opening.state, booking: true } : before;
  const state: ChatState = { ...base, slots: { ...base.slots } };
  const texts: string[] = [];

  const finish = (suggestions: string[], extra?: Partial<Turn>): Turn => ({ texts, state, suggestions, ...extra });

  /** Ask for the next missing detail, or sum everything up. */
  const proceed = (): Turn => {
    const e = estimate(state.slots);
    if (!state.quoted && state.slots.service && state.slots.size && state.slots.frequency) {
      state.quoted = true;
      texts.push(
        e
          ? `That takes about ${e.hours} hours, so around €${e.price} a visit, supplies included.`
          : "For an office we’ll confirm the exact price after a short visit.",
      );
    }
    const slot = nextSlot(state.slots);
    if (slot) {
      state.pending = slot;
      state.nextStep = `Ask for: ${slotLabels[slot].toLowerCase()}`;
      texts.push(questions[slot].ask(state.slots));
      return finish(questions[slot].chips(state.slots));
    }
    state.pending = "confirm";
    state.nextStep = "Check the details, then pass them on";
    const s = state.slots;
    texts.push(
      `Let me check I have it right, ${s.name}: ${s.service!.toLowerCase()}, ${s.size!.toLowerCase()}, ${s.frequency!.toLowerCase()}, in ${s.area}, ${s.day}. Shall I send this to the team?`,
    );
    return finish(["Yes, send it", "Change something"]);
  };

  if (/\b(human|person|someone|agent|manager)\b|call me|speak to|talk to|complain|broke|damage/.test(t)) {
    state.understood = "Wants to speak to a person";
    state.nextStep = "Hand over with the full conversation";
    state.pending = null;
    state.booking = false;
    texts.push("Of course. I’d now pass this conversation to the team, so you wouldn’t have to repeat anything. Until then, I’m still here if you need something else.");
    return finish(["Can I book a cleaning?", "How much does a cleaning cost?"]);
  }

  if (text === SAMPLE && state.booking) {
    state.slots.name ??= "Alex Morgan";
    state.slots.contact ??= "alex@example.com";
    state.understood = "Shared contact details";
    texts.push("Thank you, Alex.");
    return proceed();
  }

  if (state.pending === "confirm" && /^(yes|yep|yeah|ok|okay|sure|correct|perfect|send|please do|looks good|go ahead)\b/.test(t)) {
    state.pending = null;
    state.booking = false;
    state.done = true;
    state.understood = "Ready to book";
    state.nextStep = "Done. The team has everything it needs";
    texts.push(`All done, ${state.slots.name}. Here’s your confirmation.`);
    return finish(["Do you bring your own supplies?", "Is there a contract?", "Book another cleaning"], { confirmed: true });
  }

  if (state.pending === "change") {
    const slot = slotOrder.find((s) => t === slotLabels[s].toLowerCase());
    if (slot) {
      delete state.slots[slot];
      if (slot === "service") delete state.slots.size;
      if (slot !== "area" && slot !== "day" && slot !== "name" && slot !== "contact") state.quoted = false;
      state.understood = "Wants to correct a detail";
      return proceed();
    }
  }

  const found = extract(text, state);

  if (state.pending === "confirm" && Object.keys(found).length === 0 && /^no\b|change|wrong|edit/.test(t)) {
    state.pending = "change";
    state.understood = "Wants to correct a detail";
    state.nextStep = "Find out what to change";
    texts.push("No problem. What should I change?");
    return finish(slotOrder.map((s) => slotLabels[s]));
  }

  if (found.day?.startsWith("Sunday")) {
    state.understood = "Asked for a Sunday";
    texts.push("We don’t clean on Sundays. Would another day work?");
    state.pending = "day";
    state.booking = true;
    return finish(questions.day.chips(state.slots));
  }

  const gotKeys = Object.keys(found) as Slot[];
  // A change of service or size changes the price, so quote again.
  if (state.quoted && gotKeys.some((k) => ["service", "size", "frequency"].includes(k))) state.quoted = false;
  if (found.service && (found.service === "Office cleaning") !== isOffice(state.slots) && state.slots.service) delete state.slots.size;
  Object.assign(state.slots, found);

  const wantsToBook = /\bbook(ing)?\b|appointment|reserve|schedule|arrange|sign me up/.test(t) || (!state.booking && !state.done && /^(yes|yeah|sure|ok|please)\b/.test(t) && !!state.slots.size) ||
    (!state.booking && !!found.day);
  if (wantsToBook) state.booking = true;

  const asking = /\?|^(how|what|which|where|when|do|does|can|could|is|are)\b|price|cost/.test(t);
  const topic = gotKeys.length === 0 || asking ? topics.find((x) => x.match.test(t)) : undefined;

  if (topic && !(wantsToBook && !/price|cost|how much/.test(t))) {
    state.understood = topic.understood;
    texts.push(topic.text(state.slots));
    if (state.pending === "confirm") return finish(["Yes, send it", "Change something"]);
    if (state.booking) {
      if (estimate(state.slots) && /price|cost|how much/.test(t)) state.quoted = true;
      return proceed();
    }
    if (state.done) return finish(["Is there a contract?", "Book another cleaning"]);
    if (!state.slots.size && !isOffice(state.slots)) {
      state.pending = "size";
      state.nextStep = "Find out the size to give a price";
      if (!state.offered) texts.push("If you tell me how many bedrooms you have, I can work out a price for you.");
      state.offered = true;
      return finish(["Studio", "1 bedroom", "2 bedrooms", "3 bedrooms", "Can I book a cleaning?"]);
    }
    state.pending = null;
    state.nextStep = "Offer to arrange a visit";
    texts.push("Would you like me to arrange a visit?");
    return finish(["Yes, book a visit", ...starters.slice(1, 3)]);
  }

  if (state.booking) {
    if (wantsToBook) {
      state.understood = "Wants to book a visit";
      texts.push("Great, I’ll set that up. It only takes a minute.");
      return proceed();
    }
    if (gotKeys.length > 0) {
      const last = gotKeys[gotKeys.length - 1];
      state.understood = `Told us: ${gotKeys.map((k) => slotLabels[k].toLowerCase()).join(", ")}`;
      const covered = ["Old Town", "Riverside", "Northgate", "Lakeside"];
      if (last === "name") texts.push(`Nice to meet you, ${state.slots.name}.`);
      else if (last === "contact") texts.push("Thank you.");
      else if (found.area)
        texts.push(covered.includes(found.area) ? `Good news, we’re in ${found.area} every week.` : `Thanks. I’ll ask the team to confirm we cover ${found.area}.`);
      else if (found.day) texts.push(`${found.day}, noted.`);
      else texts.push("Got it.");
      return proceed();
    }
    const pending = state.pending && state.pending !== "confirm" && state.pending !== "change" ? state.pending : null;
    state.understood = "Not sure what was meant";
    state.nextStep = "Ask again instead of guessing";
    if (/\?|^(what|who|why|how|which)\b/.test(t)) {
      state.understood = "Outside the approved answers";
      texts.push("I don’t have an approved answer for that, so I won’t guess. I’ll add it to the enquiry for the team.");
      if (pending) texts.push(questions[pending].ask(state.slots));
      return finish(pending ? questions[pending].chips(state.slots) : ["Yes, send it", "Change something"]);
    }
    if (pending === "contact") texts.push("That doesn’t look like an email or phone number. Something like alex@example.com works.");
    else if (pending === "day") texts.push("I didn’t catch the day. We’re open Monday to Saturday.");
    else texts.push("Sorry, I didn’t quite get that.");
    if (pending) {
      if (pending !== "contact" && pending !== "day") texts.push(questions[pending].ask(state.slots));
      return finish(questions[pending].chips(state.slots));
    }
    return finish(state.pending === "change" ? slotOrder.map((s) => slotLabels[s]) : ["Yes, send it", "Change something"]);
  }

  if (gotKeys.length > 0) {
    state.understood = `Told us: ${gotKeys.map((k) => slotLabels[k].toLowerCase()).join(", ")}`;
    const e = estimate(state.slots);
    if (e) {
      state.pending = null;
      state.nextStep = "Offer to arrange a visit";
      texts.push(`For ${state.slots.size!.toLowerCase()} we’d plan about ${e.hours} hours, so around €${e.price} a visit, supplies included.`, "Would you like me to arrange one?");
      return finish(["Yes, book a visit", "Do you offer recurring cleaning?", "Is there a contract?"]);
    }
    state.booking = true;
    texts.push("We can help with that.");
    return proceed();
  }

  if (/^(hi|hello|hey|hallo|good (morning|afternoon|evening))\b/.test(t)) {
    state.understood = "Said hello";
    state.nextStep = "Find out what they need";
    texts.push("Hello! Are you looking for a one-time clean or regular help at home?");
    return finish(["Can I book a cleaning?", "How much does a cleaning cost?", "Do you offer recurring cleaning?"]);
  }
  if (/thank|great|perfect|awesome|^no\b|bye/.test(t)) {
    state.understood = "Happy with the answer";
    state.nextStep = "Stay available";
    texts.push("You’re welcome. I’m here if you think of anything else.");
    return finish(state.done ? ["Book another cleaning"] : ["Can I book a cleaning?", "Which areas do you cover?"]);
  }

  state.understood = "Outside the approved answers";
  state.nextStep = "Offer a person instead of guessing";
  texts.push("I don’t have an approved answer for that, so I won’t guess. I can pass it to the team, or help with prices, areas and bookings.");
  return finish(["Speak to a person", "How much does a cleaning cost?", "Can I book a cleaning?"]);
}

export const stages = ["Question", "Needs", "Details", "Enquiry sent"];
export function stageOf(state: ChatState) {
  if (state.done) return 3;
  const { slots, pending } = state;
  if (pending === "confirm" || pending === "change" || (slots.service && slots.size && slots.frequency)) return 2;
  return state.booking || Object.keys(slots).length > 0 ? 1 : 0;
}
