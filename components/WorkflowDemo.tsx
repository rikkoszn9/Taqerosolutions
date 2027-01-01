"use client";

import {
  Calendar,
  Check,
  Database,
  FileText,
  Mail,
  MessageCircle,
  Reply,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

/* Positions share one 600 × 460 space, so wires and nodes always line up. */
const W = 600;
const H = 460;
const core = { x: 300, y: 220 };

type Node = { label: string; icon: LucideIcon; x: number; y: number };

const inputs = {
  chat: { label: "Chat", icon: MessageCircle, x: 62, y: 80 },
  form: { label: "Form", icon: FileText, x: 62, y: 220 },
  email: { label: "Email", icon: Mail, x: 62, y: 360 },
} satisfies Record<string, Node>;

const outputs = {
  reply: { label: "Reply", icon: Reply, x: 538, y: 55 },
  crm: { label: "CRM", icon: Database, x: 538, y: 165 },
  calendar: { label: "Calendar", icon: Calendar, x: 538, y: 275 },
  team: { label: "Team", icon: Users, x: 538, y: 385 },
} satisfies Record<string, Node>;

type Scenario = {
  name: string;
  from: keyof typeof inputs;
  to: (keyof typeof outputs)[];
  log: string[];
};

const scenarios: Scenario[] = [
  {
    name: "New lead",
    from: "form",
    to: ["crm", "calendar", "team"],
    log: [
      "A visitor fills in the form on your website",
      "Their needs are checked against your criteria",
      "The lead is saved, a call offered, your team told",
    ],
  },
  {
    name: "Question",
    from: "chat",
    to: ["reply", "crm"],
    log: [
      "A customer asks something in your website chat",
      "The answer is found in content you approved",
      "They get a reply and the conversation is saved",
    ],
  },
  {
    name: "Booking",
    from: "email",
    to: ["reply", "calendar"],
    log: [
      "A client emails to ask for an appointment",
      "The request is read and a free slot is found",
      "It goes in the calendar and they get a confirmation",
    ],
  },
];

function wire(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mid = (a.x + b.x) / 2;
  return `M${a.x} ${a.y}C${mid} ${a.y} ${mid} ${b.y} ${b.x} ${b.y}`;
}

export function WorkflowDemo() {
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const scenario = scenarios[index];

  const activeIn = inputs[scenario.from];
  const isOn = (key: string) => key === scenario.from || scenario.to.includes(key as never);

  return (
    <figure className="rounded-2xl border border-white/15 bg-white/[0.045] backdrop-blur-md">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-b border-white/10 p-4 sm:px-6">
        <span className="text-[0.95rem] text-[#c6c9d2]">Example workflow</span>
        <div className="flex gap-1 rounded-lg bg-black/50 p-1" role="group" aria-label="Choose an example">
          {scenarios.map((s, i) => (
            <button
              key={s.name}
              type="button"
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                setRun(run + 1);
              }}
              className="min-h-10 rounded-md px-3 text-[0.9rem] text-[#c6c9d2] transition-colors hover:text-white aria-pressed:bg-white aria-pressed:font-medium aria-pressed:text-black"
            >
              {s.name}
            </button>
          ))}
        </div>
      </figcaption>

      <div className="relative mx-auto aspect-[600/460] w-full max-w-[36rem] lg:max-w-[29rem]" aria-hidden="true">
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" fill="none">
          <g stroke="#3a3f4d" strokeWidth="2">
            {Object.values(inputs).map((n) => (
              <path key={n.label} d={wire(n, core)} />
            ))}
            {Object.values(outputs).map((n) => (
              <path key={n.label} d={wire(core, n)} />
            ))}
          </g>
          <g key={run} strokeLinecap="round">
            <path className="wire-lit" d={wire(activeIn, core)} pathLength={100} stroke="#2f5bff" strokeWidth="3" />
            <path className="wire-pulse" d={wire(activeIn, core)} pathLength={100} stroke="#fff" strokeWidth="5" />
            {scenario.to.map((key) => (
              <g key={key}>
                <path
                  className="wire-lit"
                  style={{ animationDelay: "0.7s" }}
                  d={wire(core, outputs[key])}
                  pathLength={100}
                  stroke="#2f5bff"
                  strokeWidth="3"
                />
                <path
                  className="wire-pulse"
                  style={{ animationDelay: "0.75s" }}
                  d={wire(core, outputs[key])}
                  pathLength={100}
                  stroke="#fff"
                  strokeWidth="5"
                />
              </g>
            ))}
          </g>
        </svg>

        {Object.entries({ ...inputs, ...outputs }).map(([key, node]) => {
          const Icon = node.icon;
          const on = isOn(key);
          return (
            <div
              key={key}
              className="absolute flex -translate-x-1/2 -translate-y-[1.125rem] flex-col items-center sm:-translate-y-6"
              style={{ left: `${(node.x / W) * 100}%`, top: `${(node.y / H) * 100}%` }}
            >
              <span
                className={`grid size-9 place-items-center rounded-lg border transition-colors duration-500 sm:size-12 sm:rounded-xl ${
                  on ? "border-sky bg-volt text-white" : "border-[#3a3f4d] bg-coal text-mist"
                }`}
              >
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className={`mt-0.5 text-[0.8125rem] leading-tight sm:mt-1 ${on ? "text-white" : "text-mist"}`}>
                {node.label}
              </span>
            </div>
          );
        })}

        <div
          className="absolute grid aspect-square w-[23%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-black shadow-[0_0_4rem_#2f5bff]"
          style={{ left: "50%", top: `${(core.y / H) * 100}%` }}
        >
          <svg viewBox="0 0 28 28" className="w-1/2">
            <path d="M3 6h22M14 6v15" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
            <circle cx="14" cy="23" r="4" fill="#2f5bff" />
          </svg>
        </div>
      </div>

      <ol key={index} aria-live="polite" className="space-y-2.5 border-t border-white/10 p-4 sm:px-6 sm:py-5">
        {scenario.log.map((line, i) => (
          <li
            key={line}
            className="log-line flex gap-3 text-[0.95rem] leading-snug"
            style={{ animationDelay: `${i * 0.5}s` }}
          >
            <Check className="mt-0.5 size-4 shrink-0 text-sky" aria-hidden="true" />
            {line}
          </li>
        ))}
      </ol>
    </figure>
  );
}
