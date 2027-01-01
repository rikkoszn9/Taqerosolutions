import type { ServiceOption } from "./enquiry";

export const values = [
  {
    title: "Reduce manual tasks",
    text: "Copying data between tools, sorting inboxes and updating records can run in the background instead of filling someone’s afternoon.",
  },
  {
    title: "Improve customer response times",
    text: "Common questions get an immediate answer, including in the evening and at weekends when nobody is at a desk.",
  },
  {
    title: "Automate repetitive processes",
    text: "Work that follows the same steps every time is handled the same way every time, without reminders.",
  },
  {
    title: "Capture more leads",
    text: "Every enquiry is recorded, acknowledged and passed to the right person, so fewer are lost in an inbox.",
  },
  {
    title: "Improve operational efficiency",
    text: "Your tools share information with each other, so your team spends less time looking for it.",
  },
  {
    title: "Provide better customer experiences",
    text: "Customers get clear, consistent replies, and reach a person quickly when they need one.",
  },
];

export type ServiceIcon = "chat" | "workflow" | "filter" | "support" | "custom";

export const services: {
  title: string;
  text: string;
  cta: string;
  option: ServiceOption;
  icon: ServiceIcon;
}[] = [
  {
    title: "AI Chatbots",
    text: "Chatbots that answer customer questions, provide support and qualify leads around the clock, using your own content and tone of voice.",
    cta: "Ask about a chatbot",
    option: "AI Chatbot",
    icon: "chat",
  },
  {
    title: "Business Process Automation",
    text: "We connect the tools you already use and automate the repetitive steps between them, so work moves on without being pushed.",
    cta: "Ask about automation",
    option: "Business Automation",
    icon: "workflow",
  },
  {
    title: "AI Lead Generation & Qualification",
    text: "Systems that capture, organise and qualify potential customers automatically, so your team starts with the ones worth a call.",
    cta: "Ask about lead systems",
    option: "AI Lead Generation",
    icon: "filter",
  },
  {
    title: "AI Customer Support",
    text: "Support that handles common questions, shortens response times and hands complex cases to your team with the full context.",
    cta: "Ask about support",
    option: "AI Customer Support",
    icon: "support",
  },
  {
    title: "Custom AI Solutions",
    text: "When no standard product fits, we design a system around the way your business actually works.",
    cta: "Describe your idea",
    option: "Custom AI Solution",
    icon: "custom",
  },
];

export const steps = [
  {
    title: "Discovery",
    lead: "We understand your business, challenges and goals.",
    text: "You show us how work gets done today and where time is being lost.",
  },
  {
    title: "Strategy",
    lead: "We identify where AI and automation can create value.",
    text: "You get a clear recommendation, including what isn’t worth automating.",
  },
  {
    title: "Implementation",
    lead: "We build and integrate a solution tailored to your business.",
    text: "It is connected to your tools and tested with you before it goes live.",
  },
  {
    title: "Optimisation",
    lead: "We refine the system so it continues delivering value.",
    text: "Real usage shows what to adjust as your business changes.",
  },
];

export const reasons = [
  {
    title: "Tailored solutions",
    text: "Designed around your processes, customers and existing software, not adapted from someone else’s setup.",
  },
  {
    title: "Time-saving automation",
    text: "We start with the tasks that take the most hours, so the first system you launch is one your team notices.",
  },
  {
    title: "Improved efficiency",
    text: "Fewer handovers and less duplicate entry leave fewer places for work to stall or go wrong.",
  },
  {
    title: "Modern AI technology",
    text: "We choose current models and platforms for the job at hand, and explain the choice in plain language.",
  },
  {
    title: "Business-focused strategies",
    text: "Each project begins with a business goal. If AI isn’t the right way to reach it, we’ll tell you.",
  },
  {
    title: "Professional implementation",
    text: "Agreed scope, testing before launch and a proper handover, so your team knows how everything works.",
  },
];

export const faqs = [
  {
    q: "What does Taqero Solutions do?",
    a: "We design and build AI chatbots and automated workflows for businesses. That covers customer support, lead capture and qualification, internal processes, and custom systems for needs that standard software doesn’t meet.",
  },
  {
    q: "What types of businesses can benefit from AI automation?",
    a: "Any business that handles repeat questions, regular enquiries or routine admin. Service companies, online shops, agencies, clinics, property firms and hospitality businesses are typical examples. Industry matters less than having a task that happens often and follows a pattern.",
  },
  {
    q: "How do AI chatbots work?",
    a: "A chatbot uses a language model to understand what someone is asking, then answers using information you approve, such as your services, policies and help pages. We set limits on what it can say, and it can pass the conversation to a person when a question falls outside them.",
  },
  {
    q: "Can you integrate AI into our existing systems?",
    a: "In most cases, yes. Many CRMs, calendars, email platforms, online shops and help desks can be connected directly. During discovery we check each tool you use and tell you early if something can’t be connected or needs a workaround.",
  },
  {
    q: "How long does implementation take?",
    a: "It depends on the scope. A focused chatbot is much quicker to deliver than a workflow that spans several systems. You’ll have a timeline with clear stages before any work begins.",
  },
  {
    q: "How much do your services cost?",
    a: "Pricing depends on complexity, the number of integrations and the support you want afterwards. Share an approximate budget in the enquiry form if you have one and we’ll suggest what is realistic within it. You’ll see the price before you commit. Some tools and AI models also charge their own usage fees, which we’ll point out in advance.",
  },
  {
    q: "Do you offer customised solutions?",
    a: "Yes. Every project is shaped around your processes, and we also build complete custom systems when existing products don’t fit.",
  },
  {
    q: "How can we get started?",
    a: "Send us an enquiry with a short description of your business and what you’d like to automate. You don’t need a technical brief. If you aren’t sure which service you need, choose “Not Sure Yet” and we’ll work it out together.",
  },
];
