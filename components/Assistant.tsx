"use client";

import { ArrowUp, FileText, Play, RotateCcw, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { parseAnswer, type DemoName } from "@/lib/assistant/parse";
import type { Enquiry, ServiceOption } from "@/lib/enquiry";
import { site } from "@/lib/site";
import { ASSISTANT_EVENT } from "./AskButton";
import { DEMO_EVENT } from "./HeroScene";
import { Orb } from "./Orb";
import { SERVICE_EVENT, type ServiceEventDetail } from "./ServiceLink";

type Message = { role: "user" | "assistant"; content: string };
type Problem = "slow_down" | "offline" | "unavailable";

const starters = ["What could you automate for me?", "Look at my website", "What does it cost?"];
const demoNames: Record<DemoName, [index: number, label: string]> = {
  chatbot: [0, "Open the chatbot demo"],
  leads: [1, "Open the lead demo"],
  inbox: [2, "Open the inbox demo"],
};
const problems: Record<Problem, string> = {
  slow_down: "That was a lot of messages at once. Wait a minute, then try again.",
  offline: "The connection dropped. Check your internet and try again.",
  unavailable: "The assistant is taking a break.",
};

/** The real AI assistant: a full sheet on phones, a floating panel on larger screens. */
export function Assistant() {
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const request = useRef<AbortController | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  const open = useCallback(() => {
    const el = dialog.current;
    if (!el || el.open) return;
    if (matchMedia("(min-width: 64rem)").matches) {
      el.show();
      input.current?.focus();
    } else {
      el.showModal();
      el.focus(); // Not the text box, so the keyboard stays down until it's wanted.
    }
  }, []);
  const close = useCallback(() => dialog.current?.close(), []);

  useEffect(() => {
    window.addEventListener(ASSISTANT_EVENT, open);
    return () => window.removeEventListener(ASSISTANT_EVENT, open);
  }, [open]);

  // On phones the sheet shrinks to the space above the keyboard.
  useEffect(() => {
    const view = window.visualViewport;
    if (!view) return;
    const fit = () => {
      dialog.current?.style.setProperty("--view", `${view.height}px`);
      dialog.current?.style.setProperty("--view-top", `${view.offsetTop}px`);
    };
    fit();
    view.addEventListener("resize", fit);
    view.addEventListener("scroll", fit);
    return () => {
      view.removeEventListener("resize", fit);
      view.removeEventListener("scroll", fit);
    };
  }, []);

  useEffect(() => {
    const el = log.current;
    if (el && messages.length > 0) el.scrollTop = el.scrollHeight;
  }, [messages, busy, problem]);

  useEffect(() => () => request.current?.abort(), []);

  async function ask(history: Message[]) {
    setMessages(history);
    setProblem(null);
    setBusy(true);
    // The tapped button is about to disappear. On phones this also lowers the keyboard to show the answer.
    (matchMedia("(min-width: 64rem)").matches ? input : dialog).current?.focus();
    const controller = new AbortController();
    request.current = controller;
    let answer = "";
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });
      if (!response.ok || !response.body || !response.headers.get("Content-Type")?.startsWith("text/plain")) {
        setProblem(response.status === 429 ? "slow_down" : "unavailable");
        return;
      }
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (controller.signal.aborted) return;
        answer += value;
        setMessages([...history, { role: "assistant", content: answer }]);
      }
      if (!answer.trim()) setProblem("unavailable");
    } catch {
      if (!controller.signal.aborted) setProblem("offline");
    } finally {
      if (request.current === controller) setBusy(false);
    }
  }

  function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    setDraft("");
    if (input.current) input.current.style.height = "";
    void ask([...messages, { role: "user", content }]);
  }

  function restart() {
    request.current?.abort();
    request.current = null;
    setMessages([]);
    setProblem(null);
    setBusy(false);
  }

  /** Closes the chat on phones and moves to a part of the home page. */
  function goTo(id: string, then: () => void) {
    if (dialog.current?.matches(":modal")) close();
    if (pathname !== "/") router.push(`/#${id}`);
    let tries = 0;
    const arrive = () => {
      const target = document.getElementById(id);
      if (!target) {
        if (tries++ < 40) setTimeout(arrive, 100);
        return;
      }
      then();
      requestAnimationFrame(() => target.scrollIntoView());
    };
    arrive();
  }

  const showDemo = (name: DemoName) =>
    goTo("work", () => window.dispatchEvent(new CustomEvent(DEMO_EVENT, { detail: demoNames[name][0] })));

  const openForm = (fill?: Partial<Enquiry>) =>
    goTo("enquire", () => {
      if (!fill) return;
      const detail: ServiceEventDetail = { option: fill.service as ServiceOption, fill };
      window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail }));
    });

  const last = messages.at(-1);
  const waiting = busy && last?.role === "user";
  const replies = last?.role === "assistant" && !busy ? parseAnswer(last.content).ask : [];
  const pill =
    "press min-h-11 rounded-full border border-[#4a5fae] px-4 text-left text-[0.95rem] text-sky hover:border-sky hover:bg-volt/20 hover:text-white";

  return (
    <dialog
      ref={dialog}
      tabIndex={-1}
      aria-label="AI assistant"
      className="assistant"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center gap-3 border-b border-white/10 py-2 pl-4 pr-2">
          <Orb className="size-9" thinking={busy} />
          <p className="min-w-0 flex-1 leading-tight">
            <span className="block font-display text-lg font-medium">Taqero AI</span>
            <span className="block text-[0.875rem] text-mist">{busy ? "Thinking…" : "Real AI, not a script"}</span>
          </p>
          {messages.length > 0 && (
            <button type="button" onClick={restart} aria-label="Start over" className="press grid size-11 place-items-center rounded-full text-[#c6c9d2] hover:bg-white/10 hover:text-white">
              <RotateCcw className="size-5" aria-hidden="true" />
            </button>
          )}
          <button type="button" onClick={close} aria-label="Close" className="press grid size-11 place-items-center rounded-full text-[#c6c9d2] hover:bg-white/10 hover:text-white">
            <X className="size-6" aria-hidden="true" />
          </button>
        </header>

        <div ref={log} className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4">
          {messages.length === 0 ? (
            <div className="m-auto flex flex-col items-center py-4 text-center">
              <Orb className="size-28" />
              <h2 className="mt-7 text-3xl font-semibold tracking-tight">What eats your time?</h2>
              <p className="mt-2 max-w-[17rem] text-mist">Tell me about your business, in any language.</p>
              <div className="mt-6 flex flex-col items-center gap-2">
                {starters.map((s) => (
                  <button key={s} type="button" className={pill} onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div role="log" aria-label="Conversation" aria-busy={busy} className="flex flex-col gap-3">
              {messages.map((m, i) =>
                m.role === "user" ? (
                  <p key={i} className="log-line max-w-[86%] self-end whitespace-pre-wrap rounded-2xl rounded-br-sm bg-volt px-4 py-2.5 leading-snug [overflow-wrap:anywhere]">
                    <span className="sr-only">You: </span>
                    {m.content}
                  </p>
                ) : (
                  <Answer key={i} content={m.content} ready={!busy || i < messages.length - 1} onDemo={showDemo} onForm={openForm} />
                ),
              )}
              {waiting && (
                <p className="flex gap-1.5 self-start rounded-2xl rounded-bl-sm bg-[#22252d] px-4 py-4" aria-label="Thinking">
                  <span className="dot" />
                  <span className="dot" />
                  <span className="dot" />
                </p>
              )}
            </div>
          )}

          {problem && (
            <div role="alert" className="rounded-2xl border border-alert/50 bg-alert/10 p-4 leading-snug">
              <p>
                {problems[problem]}
                {problem === "unavailable" && (
                  <>
                    {" "}
                    Write to{" "}
                    <a className="underline [overflow-wrap:anywhere]" href={`mailto:${site.contactEmail}`}>
                      {site.contactEmail}
                    </a>{" "}
                    or use the form.
                  </>
                )}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className={pill} onClick={() => ask(last?.role === "assistant" ? messages.slice(0, -1) : messages)}>
                  Try again
                </button>
                {problem === "unavailable" && (
                  <button type="button" className={pill} onClick={() => openForm()}>
                    Open the form
                  </button>
                )}
              </div>
            </div>
          )}

          {replies.length > 0 && !problem && (
            <div className="log-line flex flex-wrap gap-2">
              {replies.map((r) => (
                <button key={r} type="button" className={pill} onClick={() => send(r)}>
                  {r}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-white/10 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-3">
          <form
            onSubmit={(event: FormEvent<HTMLFormElement>) => {
              event.preventDefault();
              send(draft);
            }}
            className="flex items-end gap-2"
          >
            <label htmlFor="assistant-input" className="sr-only">
              Your message
            </label>
            <textarea
              ref={input}
              id="assistant-input"
              rows={1}
              maxLength={800}
              value={draft}
              placeholder="Type your message"
              className="field !rounded-3xl max-h-32 resize-none !px-4"
              onChange={(event) => {
                setDraft(event.target.value);
                event.target.style.height = "auto";
                event.target.style.height = `${event.target.scrollHeight + 2}px`;
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault();
                  send(draft);
                }
              }}
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={busy || !draft.trim()}
              className="press grid size-12 shrink-0 place-items-center rounded-full bg-volt hover:bg-volt-deep disabled:bg-[#2a2d35] disabled:text-mist"
            >
              <ArrowUp className="size-5" aria-hidden="true" />
            </button>
          </form>
          <p className="mt-2 text-center text-[0.8125rem] leading-snug text-mist">
            AI can be wrong. Keep private details out.{" "}
            <Link href="/privacy#assistant" onClick={close} className="underline underline-offset-2">
              Privacy
            </Link>
          </p>
        </div>
      </div>
    </dialog>
  );
}

function Answer({
  content,
  ready,
  onDemo,
  onForm,
}: {
  content: string;
  ready: boolean;
  onDemo: (name: DemoName) => void;
  onForm: (fill?: Partial<Enquiry>) => void;
}) {
  const { text, show, enquiry } = parseAnswer(content);
  const action = "press inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 font-medium text-black hover:bg-[#dfe4ff]";
  return (
    <div className="log-line flex max-w-[92%] flex-col items-start gap-2.5 self-start">
      {text && (
        <p className="whitespace-pre-wrap rounded-2xl rounded-bl-sm bg-[#22252d] px-4 py-2.5 leading-relaxed [overflow-wrap:anywhere]">
          <span className="sr-only">Taqero AI: </span>
          {text}
        </p>
      )}
      {ready && enquiry && (
        <div className="log-line rounded-2xl border border-volt bg-[#0d1535] p-4">
          <p className="font-display text-lg font-medium">{enquiry.service}</p>
          <p className="mt-1.5 whitespace-pre-wrap leading-relaxed text-[#d3d6de] [overflow-wrap:anywhere]">{enquiry.message}</p>
          <button type="button" className={`${action} mt-4`} onClick={() => onForm(enquiry)}>
            <FileText className="size-4" aria-hidden="true" />
            Check and send
          </button>
          <p className="mt-2 text-[0.875rem] text-mist">Nothing has been sent yet.</p>
        </div>
      )}
      {ready &&
        show.map((name) =>
          name === "form" ? (
            !enquiry && (
              <button key={name} type="button" className={action} onClick={() => onForm()}>
                <FileText className="size-4" aria-hidden="true" />
                Open the form
              </button>
            )
          ) : (
            <button key={name} type="button" className={action} onClick={() => onDemo(name)}>
              <Play className="size-4" aria-hidden="true" />
              {demoNames[name][1]}
            </button>
          ),
        )}
    </div>
  );
}
