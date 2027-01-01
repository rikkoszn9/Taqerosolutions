import type { Level } from "./leads";

/** Messages for the inbox demo. Fjord & Pine, a furniture workshop, and everyone here are made up. */

/** In the order they should be dealt with. */
export const categories = [
  "Urgent enquiries",
  "New customers",
  "Booking requests",
  "Customer support",
  "General questions",
  "Low priority",
] as const;
export type Category = (typeof categories)[number];

export type Email = {
  id: string;
  from: string;
  subject: string;
  received: string;
  body: string;
  category: Category;
  urgency: string;
  priority: Level;
  summary: string;
  action: string;
  /** Empty when no answer is needed. */
  reply: string;
};

export const emails: Email[] = [
  {
    id: "trade",
    from: "Weekly Trade News",
    subject: "10 interior trends to watch",
    received: "06:30",
    body: "This week: warm woods, curved edges and why everyone is talking about cork. Plus our guide to the spring fairs.",
    category: "Low priority",
    urgency: "None",
    priority: "Low",
    summary: "A weekly industry newsletter. Nothing to answer.",
    action: "Move to the reading folder",
    reply: "",
  },
  {
    id: "halden",
    from: "Ingrid Solberg, Studio Halden",
    subject: "Desks for our new office",
    received: "07:12",
    body: "Hello, we’re moving office in May and need 12 oak desks with cable trays. Could you send a quote and tell us how long it would take? We’d also like to see a sample.",
    category: "New customers",
    urgency: "This week",
    priority: "High",
    summary: "A design studio wants a quote for 12 oak desks with cable trays before moving in May. They’d like a sample.",
    action: "Create a lead and prepare a quote",
    reply: "Hi Ingrid,\n\nThank you for thinking of us for your new office. Twelve oak desks with cable trays are well within what we make.\n\nCould you tell us the size you have in mind and your moving date? We’ll then send a quote with a delivery date, and an oak sample in the post.\n\nKind regards,\nFjord & Pine",
  },
  {
    id: "jonas",
    from: "Jonas Vik",
    subject: "Do you sell oil for oak tables?",
    received: "07:40",
    body: "Hi, I have an oak table, not one of yours I’m afraid. Do you sell the oil you use, and how often should I apply it?",
    category: "General questions",
    urgency: "No deadline",
    priority: "Low",
    summary: "Asks whether you sell wood oil and how often to use it.",
    action: "Answer with the care guide",
    reply: "Hi Jonas,\n\nYes, we sell the same oil we use in the workshop, and it’s fine for tables made elsewhere. For a table in daily use, twice a year is usually enough.\n\nOur care guide is attached.\n\nKind regards,\nFjord & Pine",
  },
  {
    id: "sofia",
    from: "Sofia Renner",
    subject: "Table arrived cracked, guests tomorrow!",
    received: "08:03",
    body: "The dining table came this morning with a crack across the top. We have 14 people coming tomorrow evening and now nothing to seat them at. Please call me as soon as you can. Order 3212.",
    category: "Urgent enquiries",
    urgency: "Today",
    priority: "High",
    summary: "The table from order 3212 arrived cracked, and the customer has 14 guests tomorrow evening. She wants a call.",
    action: "Call now and offer a loan table",
    reply: "Dear Sofia,\n\nI’m so sorry your table arrived damaged, especially the day before you have guests. We’re calling you this morning to find a way to seat everyone tomorrow, and we’ll then sort out the replacement.\n\nIf you have a photo of the crack, please send it. You don’t need to do anything else.\n\nKind regards,\nFjord & Pine",
  },
  {
    id: "keller",
    from: "Martin Keller",
    subject: "Showroom visit on Thursday?",
    received: "08:20",
    body: "Good morning, my wife and I would like to see your dining chairs in person. Is Thursday after 3 pm possible?",
    category: "Booking requests",
    urgency: "Before Thursday",
    priority: "Medium",
    summary: "A couple would like to see dining chairs in the showroom on Thursday after 3 pm.",
    action: "Offer Thursday at 15:30",
    reply: "Hi Martin,\n\nYou’re both very welcome. Thursday at 15:30 is free, and we’ll have the dining chairs set out for you to try.\n\nDoes that time work for you?\n\nKind regards,\nFjord & Pine",
  },
  {
    id: "amira",
    from: "Amira Haddad",
    subject: "Where is order 3187?",
    received: "08:34",
    body: "Hi, I ordered a bookcase four weeks ago (order 3187) and haven’t heard anything since. Is it still coming this month?",
    category: "Customer support",
    urgency: "Today or tomorrow",
    priority: "Medium",
    summary: "An existing customer asks whether the bookcase from order 3187 will still arrive this month.",
    action: "Check the order and confirm a date",
    reply: "Hi Amira,\n\nThank you for your patience, and sorry you had to ask. I’m checking order 3187 with the workshop now and will send you a delivery date by tomorrow at noon.\n\nKind regards,\nFjord & Pine",
  },
  {
    id: "petra",
    from: "Petra Lang",
    subject: "Need to move my repair appointment",
    received: "08:51",
    body: "Hello, something has come up and I can’t make Wednesday for the chair repair. Could we do the week after instead? Mornings are best.",
    category: "Booking requests",
    urgency: "Before Wednesday",
    priority: "Medium",
    summary: "Can’t make Wednesday’s chair repair and asks for a morning the week after.",
    action: "Free up Wednesday, offer two mornings",
    reply: "Hi Petra,\n\nNo problem, I’ve noted that Wednesday doesn’t work. The week after, we could do Tuesday at 09:00 or Thursday at 10:00.\n\nWhich would you prefer?\n\nKind regards,\nFjord & Pine",
  },
  {
    id: "storage",
    from: "CloudBox",
    subject: "Your monthly storage summary",
    received: "09:00",
    body: "You used 41% of your storage last month. No action is needed.",
    category: "Low priority",
    urgency: "None",
    priority: "Low",
    summary: "An automatic storage report. Nothing to do.",
    action: "Archive",
    reply: "",
  },
];
