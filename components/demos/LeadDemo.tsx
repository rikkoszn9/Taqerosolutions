"use client";

import { Check, Clock, Plus, Target } from "lucide-react";
import { useState } from "react";
import { buildOwnLead, factors, leads, levelOf, ownQuestions, total, type Level } from "@/lib/demos/leads";
import { BackButton, PriorityTag, smallButton, useMasterDetail, type DemoProps } from "./parts";

const filters = ["All", "High", "Medium", "Low"] as const;

export function LeadDemo({ onEngage }: DemoProps) {
  const [selected, setSelected] = useState("elena");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [sorted, setSorted] = useState(true);
  const [contacted, setContacted] = useState<string[]>([]);
  const [own, setOwn] = useState<number[] | null>(null);
  const view = useMasterDetail();

  const all = own ? [...leads, buildOwnLead(own)] : leads;
  const count = (level: Level) => all.filter((l) => levelOf(total(l)) === level).length;
  const shown = all
    .filter((l) => filter === "All" || levelOf(total(l)) === filter)
    .sort((a, b) => (sorted ? total(b) - total(a) : 0));
  const lead = all.find((l) => l.id === selected) ?? all[0];

  function open(id: string) {
    onEngage();
    setSelected(id);
    view.show();
  }

  return (
    <div className="grid grid-cols-1 lg:h-[43rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className={`${view.open ? "hidden lg:flex" : "flex"} min-h-0 flex-col`}>
        <div className="space-y-3 border-b border-white/10 p-4 sm:px-6">
          <div className="flex gap-1.5" role="group" aria-label="Filter by priority">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => {
                  setFilter(f);
                  onEngage();
                }}
                className="min-h-11 flex-auto whitespace-nowrap rounded-lg border border-white/15 px-2 text-[0.9rem] text-[#c6c9d2] transition-colors hover:border-white/40 hover:text-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:font-medium aria-pressed:text-black"
              >
                {f} <span className="tabular-nums">{f === "All" ? all.length : count(f)}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-3">
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[0.95rem]">
              <input
                type="checkbox"
                role="switch"
                checked={sorted}
                onChange={(event) => {
                  setSorted(event.target.checked);
                  onEngage();
                }}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="relative h-6 w-10 rounded-full bg-[#4a4e5a] transition-colors after:absolute after:left-1 after:top-1 after:size-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-volt peer-checked:after:translate-x-4 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sky"
              />
              Best leads first
            </label>
            <button
              type="button"
              onClick={() => {
                setOwn(own ?? [0, 1, 1, 1]);
                setFilter("All");
                open("own");
              }}
              className={`${smallButton} border border-white/20 hover:border-white`}
            >
              <Plus className="size-4" aria-hidden="true" />
              Test a lead
            </button>
          </div>
        </div>

        <ul className="flex-1 divide-y divide-white/10 lg:overflow-y-auto">
          {shown.map((l) => {
            const score = total(l);
            const active = l.id === lead.id;
            return (
              <li key={l.id}>
                <button
                  type="button"
                  aria-current={active ? "true" : undefined}
                  onClick={() => open(l.id)}
                  className={`flex w-full items-center gap-4 border-l-[3px] px-4 py-3.5 text-left transition-colors sm:px-5 ${
                    active ? "border-transparent lg:border-volt lg:bg-volt/15" : "border-transparent hover:bg-white/5"
                  }`}
                >
                  <ScoreRing score={score} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <span className="truncate font-medium">{l.name}</span>
                      <PriorityTag level={levelOf(score)} />
                    </span>
                    <span className="mt-0.5 block truncate text-[0.95rem] text-[#c6c9d2]">{l.request}</span>
                    <span className="block truncate text-[0.9rem] text-mist">
                      {contacted.includes(l.id) ? (
                        <span className="text-sky">Next step approved</span>
                      ) : (
                        `${l.budget}, ${l.timing.charAt(0).toLowerCase()}${l.timing.slice(1)}`
                      )}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="border-t border-white/10 px-4 py-3 text-[0.9rem] text-mist sm:px-6">
          {sorted ? "Sorted by score. Switch it off to see the order they arrived in." : "In order of arrival. The best lead is easy to miss here."}
        </p>
      </div>

      <div
        ref={view.detail}
        tabIndex={-1}
        aria-label={`Details for ${lead.name}`}
        role="region"
        className={`${view.open ? "" : "hidden lg:block"} scroll-mt-20 border-white/10 bg-white/[0.035] p-4 !outline-none sm:p-6 lg:overflow-y-auto lg:border-l`}
      >
        <BackButton onClick={view.back}>All leads</BackButton>
        <div key={lead.id} className="demo-in">
          <div className="flex items-center gap-4">
            <ScoreRing score={total(lead)} large />
            <div className="min-w-0">
              <h4 className="font-display text-2xl font-medium leading-tight">{lead.name}</h4>
              <p className="text-[#c6c9d2]">{lead.request}</p>
              <p className="mt-1.5">
                <PriorityTag level={levelOf(total(lead))} />
              </p>
            </div>
          </div>

          {lead.id === "own" && own ? (
            <OwnLeadForm own={own} onChange={setOwn} />
          ) : (
            <blockquote className="mt-5 rounded-xl bg-black/60 p-4 leading-relaxed">{lead.message}</blockquote>
          )}

          <dl className="mt-5 grid gap-4 sm:grid-cols-2">
            <Fact icon={Target} label="Interest" value={lead.interest} />
            <Fact icon={Clock} label="Urgency" value={lead.urgency} />
          </dl>

          <h5 className="mt-6 font-medium">Why this score</h5>
          <ul className="mt-3 space-y-3.5">
            {factors.map((f) => {
              const { points, why } = lead.score[f.key];
              return (
                <li key={f.key} className="text-[0.95rem]">
                  <div className="flex justify-between gap-4">
                    <span>{f.label}</span>
                    <span className="tabular-nums text-mist">
                      {points} of {f.max}
                    </span>
                  </div>
                  <div className="my-1.5 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                    <div
                      className="h-full rounded-full bg-volt transition-[width] duration-300"
                      style={{ width: `${(points / f.max) * 100}%` }}
                    />
                  </div>
                  <p className="leading-snug text-mist">{why}</p>
                </li>
              );
            })}
          </ul>

          <div className="mt-6 rounded-xl border border-volt/60 bg-volt/15 p-4">
            <p className="text-[0.9rem] text-sky">Recommended next step</p>
            <p className="mt-0.5 font-display text-xl font-medium">{lead.action.title}</p>
            <p className="mt-1 leading-relaxed text-[#d3d6de]">{lead.action.text}</p>
            <div aria-live="polite" className="mt-3">
              {contacted.includes(lead.id) ? (
                <p className="flex min-h-11 items-center gap-2 text-[0.95rem]">
                  <Check className="size-4 shrink-0 text-sky" aria-hidden="true" />
                  Approved. A live system would now carry it out.
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setContacted([...contacted, lead.id]);
                    onEngage();
                  }}
                  className={`${smallButton} bg-white text-black hover:bg-[#dfe6ff]`}
                >
                  Approve this step
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScoreRing({ score, large = false }: { score: number; large?: boolean }) {
  const colour = { High: "#ff9d94", Medium: "#b7a2ff", Low: "#8b90a0" }[levelOf(score)];
  return (
    <span className={`relative grid shrink-0 place-items-center ${large ? "size-20" : "size-12"}`}>
      <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90" aria-hidden="true">
        <circle cx="20" cy="20" r="17.5" fill="none" stroke="#ffffff1f" strokeWidth="3" />
        <circle
          cx="20"
          cy="20"
          r="17.5"
          fill="none"
          stroke={colour}
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={`${score} 100`}
          className="transition-[stroke-dasharray] duration-500"
        />
      </svg>
      <span className={`font-display font-semibold tabular-nums ${large ? "text-2xl" : "text-base"}`}>
        <span className="sr-only">Score </span>
        {score}
      </span>
    </span>
  );
}

function Fact({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-1 size-5 shrink-0 text-sky" strokeWidth={1.75} aria-hidden="true" />
      <div>
        <dt className="text-[0.9rem] text-mist">{label}</dt>
        <dd className="font-medium leading-snug">{value}</dd>
      </div>
    </div>
  );
}

function OwnLeadForm({ own, onChange }: { own: number[]; onChange: (own: number[]) => void }) {
  return (
    <div className="mt-5 grid gap-4 rounded-xl bg-black/60 p-4 sm:grid-cols-2">
      <p className="leading-snug text-[#c6c9d2] sm:col-span-2">Change the answers and watch the score move.</p>
      {ownQuestions.map((q, i) => (
        <div key={q.key}>
          <label htmlFor={`lead-${q.key}`} className="mb-1.5 block text-[0.95rem] font-medium">
            {q.label}
          </label>
          <select
            id={`lead-${q.key}`}
            className="field"
            value={own[i]}
            onChange={(event) => onChange(own.map((v, k) => (k === i ? Number(event.target.value) : v)))}
          >
            {q.options.map((o, j) => (
              <option key={o.label} value={j}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      ))}
    </div>
  );
}

