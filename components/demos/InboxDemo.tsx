"use client";

import { Check, LoaderCircle } from "lucide-react";
import { Fragment, useEffect, useState } from "react";
import { categories, emails, type Email } from "@/lib/demos/inbox";
import { BackButton, PriorityTag, smallButton, useMasterDetail, type DemoProps } from "./parts";

const needReply = emails.filter((e) => e.reply).length;

export function InboxDemo({ onEngage }: DemoProps) {
  const [read, setRead] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [grouped, setGrouped] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [handled, setHandled] = useState<string[]>([]);
  const view = useMasterDetail();

  const next = emails.find((e) => !read.includes(e.id));
  const nextId = next?.id;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => {
        if (nextId) setRead((r) => [...r, nextId]);
        else {
          setRunning(false);
          setGrouped(true);
          setSelected((s) => s ?? "sofia");
        }
      },
      nextId ? 420 : 500,
    );
    return () => clearTimeout(timer);
  }, [running, nextId]);

  function open(email: Email) {
    onEngage();
    setRead((r) => (r.includes(email.id) ? r : [...r, email.id]));
    setSelected(email.id);
    view.show();
  }

  const email = emails.find((e) => e.id === selected);
  const urgent = emails.filter((e) => e.category === "Urgent enquiries").length;

  const row = (e: Email) => {
    const done = handled.includes(e.id);
    const isRead = read.includes(e.id);
    return (
      <li key={e.id}>
        <button
          type="button"
          aria-current={e.id === selected ? "true" : undefined}
          onClick={() => open(e)}
          className={`flex w-full items-start gap-3 border-l-[3px] border-transparent px-4 py-3 text-left transition-colors sm:px-5 ${
            e.id === selected ? "lg:border-volt lg:bg-volt/15" : "hover:bg-white/5"
          }`}
        >
          <span className="mt-1.5 grid size-4 shrink-0 place-items-center" aria-hidden="true">
            {done ? (
              <Check className="size-4 text-sky" />
            ) : running && e.id === nextId ? (
              <LoaderCircle className="size-4 animate-spin text-sky" />
            ) : (
              !isRead && <span className="size-2 rounded-full bg-sky" />
            )}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline justify-between gap-3">
              <span className="truncate text-[0.9rem] text-mist">{e.from}</span>
              <span className="shrink-0 text-[0.875rem] tabular-nums text-mist">{e.received}</span>
            </span>
            <span className={`block truncate ${done ? "text-mist" : "font-medium"}`}>{e.subject}</span>
            {isRead && (
              <span className="log-line mt-1 flex items-center justify-between gap-3">
                <span className="truncate text-[0.9rem] text-sky">
                  {done ? "Done" : grouped ? e.action : e.category}
                </span>
                <PriorityTag level={e.priority} />
              </span>
            )}
          </span>
        </button>
      </li>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:h-[43rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div className={`${view.open ? "hidden lg:flex" : "flex"} min-h-0 flex-col`}>
        <div className="border-b border-white/10 p-4 sm:px-6">
          {grouped ? (
            <dl className="grid grid-cols-3 gap-3" aria-live="polite">
              {[
                [urgent, "needs you now"],
                [needReply, "replies drafted"],
                [`${handled.length} of ${emails.length}`, "done"],
              ].map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="text-[0.875rem] leading-tight text-mist">{label}</dt>
                  <dd className="whitespace-nowrap font-display text-2xl font-medium tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <div className="flex items-center justify-between gap-4">
              <p aria-live="polite" className="leading-snug">
                {running ? "Reading and sorting…" : `${emails.length} messages, in no useful order`}
              </p>
              <button
                type="button"
                aria-disabled={running}
                onClick={() => {
                  onEngage();
                  setRunning(true);
                }}
                className={`${smallButton} shrink-0 bg-volt hover:bg-volt-deep`}
              >
                Organise inbox
              </button>
            </div>
          )}
        </div>
        <div className="flex-1 lg:overflow-y-auto">
          {grouped ? (
            <div className="demo-in">
              {categories.map((category) => {
                const items = emails.filter((e) => e.category === category);
                return (
                  <Fragment key={category}>
                    <h4 className="flex justify-between border-b border-white/10 bg-[#1a1c24] px-4 py-2 text-[0.95rem] font-medium sm:px-5">
                      {category}
                      <span className="tabular-nums text-mist">{items.length}</span>
                    </h4>
                    <ul className="divide-y divide-white/10">{items.map(row)}</ul>
                  </Fragment>
                );
              })}
            </div>
          ) : (
            <ul className="divide-y divide-white/10">{emails.map(row)}</ul>
          )}
        </div>
      </div>

      <div
        ref={view.detail}
        tabIndex={-1}
        role="region"
        aria-label={email ? `Message from ${email.from}` : "Selected message"}
        className={`${view.open ? "" : "hidden lg:block"} scroll-mt-20 border-white/10 bg-white/[0.035] p-4 !outline-none sm:p-6 lg:overflow-y-auto lg:border-l`}
      >
        {email ? (
          <>
            <BackButton onClick={view.back}>Inbox</BackButton>
            <div key={email.id} className="demo-in">
              <h4 className="font-display text-2xl font-medium leading-tight">{email.subject}</h4>
              <p className="mt-1 text-mist">{email.from}</p>
              <p className="mt-4 rounded-xl bg-black/60 p-4 leading-relaxed">{email.body}</p>

              <h5 className="mt-6 font-medium">In short</h5>
              <p className="mt-1 leading-relaxed text-[#d3d6de]">{email.summary}</p>

              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-white/10 py-4 sm:grid-cols-3">
                <div>
                  <dt className="text-[0.9rem] text-mist">Category</dt>
                  <dd className="mt-0.5 font-medium leading-snug">{email.category}</dd>
                </div>
                <div>
                  <dt className="text-[0.9rem] text-mist">Answer needed</dt>
                  <dd className="mt-0.5 font-medium leading-snug">{email.urgency}</dd>
                </div>
                <div>
                  <dt className="text-[0.9rem] text-mist">Priority</dt>
                  <dd className="mt-1">
                    <PriorityTag level={email.priority} />
                  </dd>
                </div>
              </dl>

              <div className="mt-5 rounded-xl border border-volt/60 bg-volt/15 p-4">
                <p className="text-[0.9rem] text-sky">Recommended next step</p>
                <p className="mt-0.5 font-display text-xl font-medium leading-snug">{email.action}</p>
                {email.reply && (
                  <>
                    <p className="mt-4 font-medium">Suggested reply</p>
                    <p className="mt-2 whitespace-pre-line rounded-lg bg-black/60 p-4 text-[0.95rem] leading-relaxed">
                      {email.reply}
                    </p>
                  </>
                )}
                <div aria-live="polite" className="mt-4">
                  {handled.includes(email.id) ? (
                    <p className="flex min-h-11 items-center gap-2 text-[0.95rem]">
                      <Check className="size-4 shrink-0 text-sky" aria-hidden="true" />
                      {email.reply
                        ? "Approved. A live system would now send it."
                        : "Done. A live system would now file it."}
                    </p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setHandled([...handled, email.id]);
                        onEngage();
                      }}
                      className={`${smallButton} bg-white text-black hover:bg-[#dfe6ff]`}
                    >
                      {email.reply ? "Approve reply" : "Approve"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="grid h-full place-content-center justify-items-center px-8 text-center">
            <p className="font-display text-2xl font-medium">Which one would you open first?</p>
            <p className="mt-2 max-w-sm leading-relaxed text-mist">
              One of these customers needs help today. Press “Organise inbox” to find out who, or open
              any message to have it analysed.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
