"use client";

import { Check, MessageCircle, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { estimate, opening, reply, slotLabels, slotOrder, stageOf, stages, type ChatState } from "@/lib/demos/chat";
import type { DemoProps } from "./parts";

type Message =
  | { from: "bot" | "you"; text: string }
  | { from: "card"; slots: ChatState["slots"]; price: string };

const first: Message[] = opening.texts.map((text) => ({ from: "bot", text }));

function priceOf(state: ChatState) {
  const e = estimate(state.slots);
  if (e) return `About €${e.price} a visit`;
  return state.slots.service === "Office cleaning" ? "After a short visit" : "";
}

export function ChatDemo({ onEngage }: DemoProps) {
  const [messages, setMessages] = useState<Message[]>(first);
  const [state, setState] = useState(opening.state);
  const [suggestions, setSuggestions] = useState(opening.suggestions);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const el = log.current;
    if (el && messages.length > first.length) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function send(text: string) {
    if (!text.trim() || typing) return;
    onEngage();
    setMessages((m) => [...m, { from: "you", text: text.trim() }]);
    setDraft("");
    setSuggestions([]);
    setTyping(true);
    timer.current = setTimeout(() => {
      const turn = reply(text, state);
      const answers: Message[] = turn.texts.map((t) => ({ from: "bot", text: t }));
      if (turn.confirmed) answers.push({ from: "card", slots: turn.state.slots, price: priceOf(turn.state) });
      setMessages((m) => [...m, ...answers]);
      setState(turn.state);
      setSuggestions(turn.suggestions);
      setTyping(false);
    }, 750);
  }

  const stage = stageOf(state);
  const price = priceOf(state);
  const bubble = "max-w-[86%] rounded-2xl px-4 py-2.5 leading-snug [overflow-wrap:anywhere]";

  return (
    <>
      <ol className="grid grid-cols-4 gap-2 border-b border-white/10 px-4 py-3.5 sm:gap-3 sm:px-6" aria-label="Progress of the enquiry">
        {stages.map((label, i) => (
          <li key={label} aria-current={i === stage ? "step" : undefined}>
            <span className={`block h-1 rounded-full transition-colors duration-500 ${i <= stage ? "bg-volt" : "bg-white/15"}`} />
            <span className={`mt-2 block text-[0.8125rem] leading-tight sm:text-[0.9rem] ${i <= stage ? "text-white" : "text-mist"}`}>
              {label}
            </span>
          </li>
        ))}
      </ol>

      <div className="grid grid-cols-1 lg:h-[38rem] lg:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="flex h-[34rem] min-h-0 flex-col lg:h-full">
          <div
            ref={log}
            role="log"
            aria-label="Conversation with the demo assistant"
            tabIndex={0}
            className="flex flex-1 flex-col gap-2.5 overflow-y-auto p-4 sm:p-6"
          >
            {messages.map((m, i) =>
              m.from === "card" ? (
                <ConfirmationCard key={i} slots={m.slots} price={m.price} />
              ) : (
                <p
                  key={i}
                  className={`log-line ${bubble} ${m.from === "you" ? "self-end rounded-br-sm bg-volt" : "self-start rounded-bl-sm bg-[#22252d]"}`}
                >
                  <span className="sr-only">{m.from === "you" ? "You: " : "Assistant: "}</span>
                  {m.text}
                </p>
              ),
            )}
            {typing && (
              <p className={`${bubble} self-start rounded-bl-sm bg-[#22252d] text-mist`}>Typing…</p>
            )}
            {suggestions.length > 0 && (
              <div className="log-line mt-1 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="min-h-11 rounded-full border border-[#4a5fae] px-4 text-[0.95rem] text-sky transition-colors hover:border-sky hover:bg-volt/20 hover:text-white"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form
            onSubmit={(event: FormEvent<HTMLFormElement>) => {
              event.preventDefault();
              send(draft);
            }}
            className="flex gap-2 border-t border-white/10 p-3 sm:px-6 sm:py-4"
          >
            <label htmlFor="demo-chat" className="sr-only">
              Your message to the demo assistant
            </label>
            <input
              id="demo-chat"
              className="field"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask in your own words"
              maxLength={200}
              autoComplete="off"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="grid size-12 shrink-0 place-items-center rounded-lg bg-volt transition-colors hover:bg-volt-deep"
            >
              <Send className="size-5" aria-hidden="true" />
            </button>
          </form>
        </div>

        <aside
          aria-label="What the business sees"
          className="border-t border-white/10 bg-white/[0.035] p-5 sm:p-6 lg:overflow-y-auto lg:border-l lg:border-t-0"
        >
          <h4 className="font-display text-lg font-medium">What the business sees</h4>
          <dl className="mt-4 space-y-3" aria-live="polite">
            <div>
              <dt className="text-[0.9rem] text-mist">The customer</dt>
              <dd className="font-medium leading-snug">{state.understood}</dd>
            </div>
            <div>
              <dt className="text-[0.9rem] text-mist">Next step</dt>
              <dd className="font-medium leading-snug">{state.nextStep}</dd>
            </div>
          </dl>
          <h5 className="mt-6 border-t border-white/10 pt-5 font-medium">
            {state.done ? "Enquiry ready for the team" : "Enquiry so far"}
          </h5>
          <dl className="mt-3 space-y-0.5">
            {slotOrder.map((slot) => {
              const value = state.slots[slot];
              return (
                <div key={slot} className="flex min-h-8 items-center justify-between gap-4 text-[0.95rem]">
                  <dt className={value ? "text-white" : "text-mist"}>{slotLabels[slot]}</dt>
                  {value ? (
                    <dd key={value} className="log-line flex min-w-0 items-center gap-1.5 text-right leading-tight text-sky">
                      <span className="[overflow-wrap:anywhere]">{value}</span>
                      <Check className="size-4 shrink-0" aria-hidden="true" />
                    </dd>
                  ) : (
                    <dd className="text-mist">
                      <span aria-hidden="true">–</span>
                      <span className="sr-only">Not known yet</span>
                    </dd>
                  )}
                </div>
              );
            })}
          </dl>
          {price && (
            <p className="log-line mt-4 rounded-lg bg-volt/20 px-4 py-3 font-medium">{price}</p>
          )}
        </aside>
      </div>
    </>
  );
}

function ConfirmationCard({ slots, price }: { slots: ChatState["slots"]; price: string }) {
  return (
    <div className="log-line w-full max-w-md self-start rounded-2xl border border-volt bg-[#0d1535] p-5">
      <p className="flex items-center gap-2.5 font-display text-lg font-medium">
        <span className="grid size-7 place-items-center rounded-full bg-volt">
          <Check className="size-4" aria-hidden="true" />
        </span>
        Enquiry received
      </p>
      <p className="mt-3 leading-relaxed">
        {slots.service}, {slots.size!.toLowerCase()}, {slots.frequency!.toLowerCase()}
        <br />
        {slots.day}, {slots.area}
        <br />
        {price}
      </p>
      <p className="mt-3 flex gap-2 text-[0.95rem] leading-snug text-[#c6c9d2]">
        <MessageCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <span>
          In a live system, {slots.name} gets a confirmation and the team gets the full enquiry. Here,
          nothing was sent.
        </span>
      </p>
    </div>
  );
}
