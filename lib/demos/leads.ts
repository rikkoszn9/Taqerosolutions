/** Enquiries for the lead scoring demo. Harbour Kitchens and everyone here are made up. */

export type Level = "High" | "Medium" | "Low";

export const factors = [
  { key: "budget", label: "Budget fit", max: 35 },
  { key: "interest", label: "Buying interest", max: 25 },
  { key: "urgency", label: "Urgency", max: 25 },
  { key: "clarity", label: "Clear request", max: 15 },
] as const;
type FactorKey = (typeof factors)[number]["key"];

export type Lead = {
  id: string;
  name: string;
  request: string;
  budget: string;
  timing: string;
  received: string;
  message: string;
  needs: string[];
  score: Record<FactorKey, { points: number; why: string }>;
  interest: string;
  urgency: string;
  action: { title: string; text: string };
};

export const total = (lead: Lead) => factors.reduce((sum, f) => sum + lead.score[f.key].points, 0);
export const levelOf = (score: number): Level => (score >= 70 ? "High" : score >= 40 ? "Medium" : "Low");

export const leads: Lead[] = [
  {
    id: "tom",
    name: "Tom Brandt",
    request: "Ideas for a future kitchen",
    budget: "Not given",
    timing: "No date",
    received: "07:52",
    message: "Hi, just collecting inspiration at the moment. Do you have a brochure you could send me?",
    needs: ["Brochure", "Inspiration"],
    score: {
      budget: { points: 5, why: "No budget mentioned." },
      interest: { points: 8, why: "“Just collecting inspiration” points to early research." },
      urgency: { points: 3, why: "No date or deadline." },
      clarity: { points: 4, why: "Asks for a brochure, not for a project." },
    },
    interest: "Curious, still at the ideas stage",
    urgency: "None for now",
    action: { title: "Send the brochure automatically", text: "No call needed yet. Check in again in two months." },
  },
  {
    id: "elena",
    name: "Elena Fischer",
    request: "Full kitchen, renovated house",
    budget: "€28,000",
    timing: "Within 6 weeks",
    received: "08:14",
    message:
      "We’ve just renovated our house and need a complete kitchen installed within six weeks. Our budget is around €28,000 and the floor plans are ready. Could someone visit us this week?",
    needs: ["Full kitchen", "Installation", "Home visit this week"],
    score: {
      budget: { points: 35, why: "€28,000 is right for a full kitchen." },
      interest: { points: 25, why: "Asks for a visit this week and has floor plans ready." },
      urgency: { points: 23, why: "Needs installation within six weeks." },
      clarity: { points: 14, why: "Scope, budget and timing are all stated." },
    },
    interest: "Ready to buy, asked for a visit",
    urgency: "High, the schedule is tight",
    action: { title: "Call within the hour", text: "Offer two visit times this week and ask for the floor plans before you go." },
  },
  {
    id: "daniel",
    name: "Daniel Osei",
    request: "Replace one cabinet door",
    budget: "€150",
    timing: "No rush",
    received: "08:31",
    message: "One of my cabinet doors has a broken hinge and a chipped corner. Could you replace just the door? No rush.",
    needs: ["Single door", "Hinge repair"],
    score: {
      budget: { points: 3, why: "€150 is below the usual project size." },
      interest: { points: 13, why: "A real need, but a small one." },
      urgency: { points: 5, why: "Says there is no rush." },
      clarity: { points: 13, why: "Describes exactly what is broken." },
    },
    interest: "Genuine, for a small repair",
    urgency: "Low, the customer can wait",
    action: { title: "Send the repair form", text: "Let the customer upload a photo, then schedule it with other small jobs." },
  },
  {
    id: "marco",
    name: "Marco Bianchi",
    request: "Counter and storage for Café Lumen",
    budget: "€15,000",
    timing: "Opening in 3 months",
    received: "08:47",
    message:
      "I’m opening a café in three months and need a service counter with storage behind it. I’ve set aside about €15,000. What would you need from me to prepare a quote?",
    needs: ["Service counter", "Storage", "Quote"],
    score: {
      budget: { points: 29, why: "€15,000 suits a counter with storage." },
      interest: { points: 21, why: "Asks what is needed for a quote." },
      urgency: { points: 18, why: "The opening date sets a fixed deadline." },
      clarity: { points: 11, why: "Clear need, measurements still missing." },
    },
    interest: "Strong, asking for a quote",
    urgency: "Fairly high, tied to an opening date",
    action: { title: "Call today", text: "Ask for measurements and the opening date, then book a design meeting." },
  },
  {
    id: "priya",
    name: "Priya Nair",
    request: "New worktops and sink",
    budget: "€4,500",
    timing: "In 2 months",
    received: "09:05",
    message:
      "I’d like to replace my worktops and sink, ideally within the next two months. My limit is €4,500. Is that realistic for stone?",
    needs: ["Worktops", "Sink", "Advice on stone"],
    score: {
      budget: { points: 17, why: "€4,500 is workable but limits the material." },
      interest: { points: 18, why: "Asks a specific question about feasibility." },
      urgency: { points: 16, why: "Wants it done within two months." },
      clarity: { points: 13, why: "Scope and limit are clearly stated." },
    },
    interest: "Good, checking if it’s feasible",
    urgency: "Medium, two months ahead",
    action: { title: "Reply today with options", text: "Send two stone options inside the budget and offer a showroom visit." },
  },
  {
    id: "hannah",
    name: "Hannah Weiss",
    request: "Kitchen refit, rental flat",
    budget: "€9,000",
    timing: "This year",
    received: "09:20",
    message:
      "I own a flat I rent out and the kitchen needs a refit at some point this year. I’m comparing three companies. My budget is about €9,000.",
    needs: ["Simple refit", "Durable materials", "Comparable quote"],
    score: {
      budget: { points: 22, why: "€9,000 covers a simple refit." },
      interest: { points: 12, why: "Comparing three companies." },
      urgency: { points: 9, why: "“At some point this year” is flexible." },
      clarity: { points: 11, why: "Clear purpose, details still open." },
    },
    interest: "Moderate, comparing offers",
    urgency: "Low to medium, flexible timing",
    action: { title: "Follow up this week", text: "Send a fixed-price rental package, so your offer is easy to compare." },
  },
];

export const ownQuestions = [
  {
    key: "need",
    label: "What do they want?",
    options: [
      { label: "Full kitchen", clarity: 14 },
      { label: "New worktops", clarity: 12 },
      { label: "Not sure yet", clarity: 4 },
    ],
  },
  {
    key: "budget",
    label: "Their budget",
    options: [
      { label: "Over €15,000", points: 34 },
      { label: "€5,000–€15,000", points: 22 },
      { label: "Under €5,000", points: 10 },
      { label: "Not given", points: 5 },
    ],
  },
  {
    key: "timing",
    label: "When they want to start",
    options: [
      { label: "This month", points: 25 },
      { label: "In 3 months", points: 16 },
      { label: "No date", points: 4 },
    ],
  },
  {
    key: "ask",
    label: "What they ask for",
    options: [
      { label: "A visit", points: 25 },
      { label: "A price", points: 17 },
      { label: "A brochure", points: 7 },
    ],
  },
] as const;

/** Turns the visitor's four choices into a lead, scored by the same rules. */
export function buildOwnLead([need, budget, timing, ask]: number[]): Lead {
  const n = ownQuestions[0].options[need];
  const b = ownQuestions[1].options[budget];
  const t = ownQuestions[2].options[timing];
  const a = ownQuestions[3].options[ask];
  const lead: Lead = {
    id: "own",
    name: "Your test lead",
    request: n.label === "Not sure yet" ? "Undecided on the project" : n.label,
    budget: b.label,
    timing: t.label,
    received: "Just now",
    message: `Project: ${n.label.toLowerCase()}. Budget: ${b.label.toLowerCase()}. Start: ${t.label.toLowerCase()}. Asked for: ${a.label.toLowerCase()}.`,
    needs: [n.label, a.label],
    score: {
      budget: { points: b.points, why: b.label === "Not given" ? "No budget mentioned." : `${b.label} compared with the usual project size.` },
      interest: { points: a.points, why: `Asked for ${a.label.toLowerCase()}.` },
      urgency: { points: t.points, why: t.label === "No date" ? "No date or deadline." : `Wants to start: ${t.label.toLowerCase()}.` },
      clarity: { points: n.clarity, why: n.label === "Not sure yet" ? "The project isn’t defined yet." : `Knows they want: ${n.label.toLowerCase()}.` },
    },
    interest: ["Strong, asked for a visit", "Good, asked for a price", "Early, asked for a brochure"][ask],
    urgency: ["High, wants to start this month", "Medium, about three months ahead", "None stated"][timing],
    action: { title: "", text: "" },
  };
  lead.action = {
    High: { title: "Call today", text: "Offer two appointment times while interest is high." },
    Medium: { title: "Follow up this week", text: "Send a price guide that fits the request and ask one question back." },
    Low: { title: "Keep in touch automatically", text: "Send useful information and check in later. No call needed yet." },
  }[levelOf(total(lead))];
  return lead;
}
