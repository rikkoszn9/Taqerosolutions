"use client";

import { Gauge, Mail, MessageCircle, RotateCcw, type LucideIcon } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { ServiceOption } from "@/lib/enquiry";
import { ChatDemo } from "./demos/ChatDemo";
import { InboxDemo } from "./demos/InboxDemo";
import { LeadDemo } from "./demos/LeadDemo";
import type { DemoProps } from "./demos/parts";
import { buttonStyles } from "./Section";
import { CONSULTATION_NOTE, ServiceLink } from "./ServiceLink";

type Demo = {
  id: string;
  name: string;
  short: string;
  promise: string;
  icon: LucideIcon;
  title: string;
  text: string;
  hint: string;
  company: string;
  imagine: string;
  gains: string[];
  cta: string;
  option: ServiceOption;
  note: string;
  View: (props: DemoProps) => ReactNode;
};

const demos: Demo[] = [
  {
    id: "chatbot",
    name: "Website chatbot",
    short: "Chatbot",
    promise: "Turns questions into bookings",
    icon: MessageCircle,
    title: "Turn website questions into booked work",
    text: "People ask when you’re busy or closed, and many won’t wait until tomorrow. This assistant answers straight away, finds out what they need and hands your team a complete enquiry.",
    hint: "You’re a customer of a cleaning company. Ask anything, or book a visit, and watch the enquiry fill itself in.",
    company: "Brightside Cleaning",
    imagine: "Imagine this assistant handling your customer enquiries 24/7, even when your team is busy.",
    gains: [
      "Customers get an answer while they’re still interested",
      "Your team gets complete enquiries, not half the story",
      "Anything unusual goes to a person",
    ],
    cta: "Build My AI Assistant",
    option: "AI Chatbot",
    note: "This demo follows a prepared script. A system built for you uses an AI model with your own approved content.",
    View: ChatDemo,
  },
  {
    id: "leads",
    name: "Lead scoring",
    short: "Leads",
    promise: "Shows who to call first",
    icon: Gauge,
    title: "Know which customer to call first",
    text: "Enquiries look much the same until someone reads them all. This system reads each one as it arrives, scores it and tells you why, so your best opportunities don’t wait behind a brochure request.",
    hint: "You run a kitchen company. Open a lead to see why it got its score, or test one of your own.",
    company: "Harbour Kitchens",
    imagine: "Imagine knowing exactly which customers to contact first, without manually reviewing every enquiry.",
    gains: [
      "The most valuable enquiries get the fastest reply",
      "Every score comes with a reason you can check",
      "Smaller requests still get an answer, automatically",
    ],
    cta: "Get This System for My Business",
    option: "AI Lead Generation",
    note: "This demo adds up points from prepared examples. Yours would follow the criteria that matter to your business.",
    View: LeadDemo,
  },
  {
    id: "inbox",
    name: "Inbox sorting",
    short: "Inbox",
    promise: "Turns emails into next steps",
    icon: Mail,
    title: "Turn a full inbox into a clear to-do list",
    text: "Urgent problems, new customers and newsletters all land in the same place. This system reads every message, sorts it and drafts the reply, so you only have to check and approve.",
    hint: "You run a furniture workshop and it’s Monday morning. Organise the inbox, then open a message to see what the system suggests.",
    company: "Fjord & Pine",
    imagine: "Imagine starting every morning with an organised inbox and knowing exactly what needs your attention.",
    gains: [
      "Urgent messages come first, not last",
      "Replies are drafted before you sit down",
      "Nothing goes out without your approval",
    ],
    cta: "Automate My Business",
    option: "Business Automation",
    note: "This demo shows prepared emails and results. A live version reads incoming messages and connects to your own tools.",
    View: InboxDemo,
  },
];

export function Demos() {
  const [current, setCurrent] = useState(0);
  const [runs, setRuns] = useState([0, 0, 0]);
  const [engaged, setEngaged] = useState([false, false, false]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const mark = (i: number, value: boolean) =>
    setEngaged((e) => (e[i] === value ? e : e.map((v, k) => (k === i ? value : v))));

  function onKeyDown(event: KeyboardEvent) {
    const last = demos.length - 1;
    const moves: Record<string, number | undefined> = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    };
    const target = moves[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setCurrent(target);
    tabs.current[target]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Demos"
        onKeyDown={onKeyDown}
        className="grid grid-cols-3 gap-1 rounded-2xl border border-white/15 bg-white/[0.045] p-1.5 backdrop-blur-md"
      >
        {demos.map((demo, i) => (
          <button
            key={demo.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${demo.id}`}
            aria-controls={`demo-${demo.id}`}
            aria-selected={i === current}
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
            className="group flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-[#c6c9d2] transition-colors hover:bg-white/5 hover:text-white aria-selected:bg-volt aria-selected:text-white md:flex-row md:justify-start md:gap-4 md:px-5 md:py-4 md:text-left"
          >
            <demo.icon className="size-5 shrink-0 md:size-6" strokeWidth={1.75} aria-hidden="true" />
            <span>
              <span className="block text-[0.95rem] font-medium md:hidden">{demo.short}</span>
              <span className="hidden font-display text-lg font-medium leading-tight md:block">{demo.name}</span>
              <span className="mt-0.5 hidden text-[0.95rem] leading-snug text-mist group-aria-selected:text-white lg:block">
                {demo.promise}
              </span>
            </span>
          </button>
        ))}
      </div>

      {demos.map((demo, i) => (
        <div
          key={demo.id}
          id={`demo-${demo.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${demo.id}`}
          hidden={i !== current}
          className="demo-in"
        >
          <div className="grid gap-x-12 gap-y-4 pb-7 pt-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:pb-9 lg:pt-12">
            <div>
              <h3 className="text-[1.75rem] font-medium leading-tight sm:text-3xl">{demo.title}</h3>
              <p className="mt-3 max-w-[40rem] leading-relaxed text-[#c6c9d2]">{demo.text}</p>
            </div>
            <p className="self-end rounded-xl border border-iris/35 bg-iris/10 px-5 py-4 leading-relaxed">
              <span className="font-medium text-iris">Try it: </span>
              {demo.hint}
            </p>
          </div>

          <div className="overflow-clip rounded-2xl border border-white/20 bg-[#0c0d12]/80 shadow-[0_2rem_6rem_-2rem_#2f5bff80] backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.06] py-1.5 pl-4 pr-1.5 sm:pl-6">
              <p className="flex min-w-0 flex-wrap items-center gap-x-3 py-1">
                <span className="font-medium">{demo.company}</span>
                <span className="text-[0.9rem] text-mist">Simulated demo</span>
              </p>
              <button
                type="button"
                onClick={() => {
                  setRuns((r) => r.map((v, k) => (k === i ? v + 1 : v)));
                  mark(i, false);
                }}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-3 text-[0.95rem] text-[#c6c9d2] transition-colors hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                Restart
              </button>
            </div>
            {/* A new key remounts the demo, which resets everything in it. */}
            <demo.View key={runs[i]} onEngage={() => mark(i, true)} />
          </div>

          <div
            className={`mt-5 grid gap-x-14 gap-y-7 rounded-2xl border p-6 transition-colors duration-700 sm:p-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:p-10 ${
              engaged[i] ? "border-volt bg-volt" : "border-white/15 bg-white/[0.045]"
            }`}
          >
            <div>
              <p className="max-w-[34rem] text-balance font-display text-2xl font-medium leading-snug sm:text-[1.75rem]">
                {demo.imagine}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ServiceLink option={demo.option} className={engaged[i] ? buttonStyles.light : buttonStyles.primary}>
                  {demo.cta}
                </ServiceLink>
                <ServiceLink
                  option={demo.option}
                  note={CONSULTATION_NOTE}
                  className={`${buttonStyles.secondary} ${engaged[i] ? "!border-white/70" : ""}`}
                >
                  Book a Free Consultation
                </ServiceLink>
              </div>
            </div>
            <ul className="space-y-3 self-center">
              {demo.gains.map((gain) => (
                <li key={gain} className="flex gap-3 leading-snug">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-white" />
                  {gain}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-4 max-w-[46rem] text-[0.95rem] leading-relaxed text-mist">{demo.note}</p>
        </div>
      ))}
    </div>
  );
}
