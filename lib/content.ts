import type { ServiceOption } from "./enquiry";

export type ServiceIcon = "chat" | "workflow" | "filter" | "support" | "custom";

export const services: {
  title: string;
  text: string;
  option: ServiceOption;
  icon: ServiceIcon;
}[] = [
  { title: "AI Chatbots", text: "Answers your customers, day and night.", option: "AI Chatbot", icon: "chat" },
  { title: "Process Automation", text: "Connects your tools and moves the work along.", option: "Business Automation", icon: "workflow" },
  { title: "Lead Qualification", text: "Finds the customers worth a call.", option: "AI Lead Generation", icon: "filter" },
  { title: "Customer Support", text: "Handles the easy questions instantly.", option: "AI Customer Support", icon: "support" },
  { title: "Custom AI", text: "Built around the way you work.", option: "Custom AI Solution", icon: "custom" },
];

export const steps = [
  { title: "Discovery", text: "We learn how you work." },
  { title: "Strategy", text: "We pick what to automate." },
  { title: "Implementation", text: "We build and connect it." },
  { title: "Optimisation", text: "We keep improving it." },
];

export const faqs = [
  {
    q: "What kind of business is this for?",
    a: "Any business with repeat questions, regular enquiries or routine admin. Shops, studios, agencies, trades and hospitality are typical.",
  },
  {
    q: "Does it work with the tools we use?",
    a: "Usually, yes. Many CRMs, calendars, email platforms and shops can be connected. We check yours first and tell you early if something won’t work.",
  },
  {
    q: "How long does it take?",
    a: "It depends on the scope. A focused chatbot is much quicker than a workflow across several systems. You get a timeline before we start.",
  },
  {
    q: "What does it cost?",
    a: "That depends on complexity and integrations. You see the price before you commit, including any usage fees from other tools.",
  },
  {
    q: "How do we start?",
    a: "Send us a few sentences. Not sure what you need? Choose “Not Sure Yet” and we’ll work it out together.",
  },
];
