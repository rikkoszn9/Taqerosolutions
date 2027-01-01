"use client";

import { Gauge, Mail, MessageCircle, RotateCcw, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { ServiceOption } from "@/lib/enquiry";
import { AskButton } from "./AskButton";
import { ChatDemo } from "./demos/ChatDemo";
import { InboxDemo } from "./demos/InboxDemo";
import { LeadDemo } from "./demos/LeadDemo";
import type { DemoProps } from "./demos/parts";
import { DEMO_EVENT } from "./HeroScene";
import { Orb } from "./Orb";
import { buttonStyles } from "./Section";
import { CONSULTATION_NOTE, ServiceLink } from "./ServiceLink";

type Demo = {
  id: string;
  name: string;
  short: string;
  promise: string;
  icon: LucideIcon;
  hint: string;
  company: string;
  imagine: string;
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
    hint: "You’re the customer. Book a cleaning.",
    company: "Brightside Cleaning",
    imagine: "Imagine this assistant handling your customer enquiries 24/7, even when your team is busy.",
    cta: "Build My AI Assistant",
    option: "AI Chatbot",
    note: "Simulated with a script. Yours runs on real AI with your content.",
    View: ChatDemo,
  },
  {
    id: "leads",
    name: "Lead scoring",
    short: "Leads",
    promise: "Shows who to call first",
    icon: Gauge,
    hint: "You’re the boss. Who do you call first?",
    company: "Harbour Kitchens",
    imagine: "Imagine knowing exactly which customers to contact first, without manually reviewing every enquiry.",
    cta: "Get This System for My Business",
    option: "AI Lead Generation",
    note: "Simulated with sample leads. Yours follows your own criteria.",
    View: LeadDemo,
  },
  {
    id: "inbox",
    name: "Inbox sorting",
    short: "Inbox",
    promise: "Turns emails into next steps",
    icon: Mail,
    hint: "Monday morning. Organise the inbox.",
    company: "Fjord & Pine",
    imagine: "Imagine starting every morning with an organised inbox and knowing exactly what needs your attention.",
    cta: "Automate My Business",
    option: "Business Automation",
    note: "Simulated with sample emails. Yours connects to your own inbox.",
    View: InboxDemo,
  },
];

export function Demos() {
  const [current, setCurrent] = useState(0);
  const [runs, setRuns] = useState([0, 0, 0]);
  const [engaged, setEngaged] = useState([false, false, false]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // The 3D objects at the top of the page open their own demo.
  useEffect(() => {
    const onDemo = (event: Event) => setCurrent((event as CustomEvent<number>).detail);
    window.addEventListener(DEMO_EVENT, onDemo);
    return () => window.removeEventListener(DEMO_EVENT, onDemo);
  }, []);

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
          <p className="px-1 pb-4 pt-6 font-display text-xl font-medium lg:pb-6 lg:pt-9 lg:text-3xl">{demo.hint}</p>

          <div className="stage overflow-clip rounded-[1.5rem] border border-white/20 bg-[#0c0d12]/80 shadow-[0_2rem_6rem_-2rem_#2f5bff80] backdrop-blur-xl">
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
            className={`mt-5 flex flex-col gap-6 rounded-[1.5rem] border p-6 transition-colors duration-700 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 ${
              engaged[i] ? "border-volt bg-volt" : "border-white/15 bg-white/[0.045]"
            }`}
          >
            <p className="max-w-[32rem] text-balance font-display text-2xl font-medium leading-snug">{demo.imagine}</p>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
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
          <p className="mt-3 px-1 text-[0.95rem] text-mist">{demo.note}</p>
          {demo.id === "chatbot" && (
            <AskButton className="mt-1 inline-flex min-h-11 items-center gap-2.5 px-1 font-medium text-sky underline decoration-sky/40 underline-offset-[6px] hover:text-white">
              <Orb className="size-6" />
              Talk to our real AI
            </AskButton>
          )}
        </div>
      ))}
    </div>
  );
}
