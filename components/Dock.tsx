"use client";

import { House, LayoutGrid, Play, Send } from "lucide-react";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { AskButton } from "./AskButton";
import { Orb } from "./Orb";

const items = [
  { id: "top", label: "Home", href: "/", icon: House },
  { id: "work", label: "Demos", href: "/#work", icon: Play },
  { id: "services", label: "Services", href: "/#services", icon: LayoutGrid },
  { id: "enquire", label: "Contact", href: "/#enquire", icon: Send },
];

/** App-style navigation for phones. Steps aside while someone is typing. */
export function Dock() {
  const active = useActiveSection(items.map((i) => i.id));
  return (
    <nav aria-label="Quick navigation" className="dock fixed inset-x-0 bottom-0 z-50 flex justify-center lg:hidden">
      <div className="glass mx-4 mb-[max(0.75rem,env(safe-area-inset-bottom))] grid w-full max-w-sm grid-cols-5 gap-0.5 rounded-[1.6rem] p-1.5">
        {items.map(({ id, label, href, icon: Icon }, i) => (
          <Fragment key={id}>
          {i === 2 && (
            <AskButton className="press flex min-h-13 flex-col items-center justify-center gap-0.5 rounded-[1.25rem] text-[0.8125rem] font-medium text-white">
              <Orb className="-mt-5 size-10" />
              Ask AI
            </AskButton>
          )}
          <Link
            href={href}
            aria-current={active === id ? "true" : undefined}
            className="press flex min-h-13 flex-col items-center justify-center gap-0.5 rounded-[1.25rem] text-[0.8125rem] font-medium text-[#c6c9d2] transition-colors duration-300 aria-[current]:bg-volt aria-[current]:text-white"
          >
            <Icon className="size-5" strokeWidth={1.9} aria-hidden="true" />
            {label}
          </Link>
          </Fragment>
        ))}
      </div>
    </nav>
  );
}

/** The last listed section whose top has passed the middle of the screen. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("");
  const key = ids.join();

  useEffect(() => {
    const list = key.split(",");
    let queued = 0;
    const measure = () => {
      queued = 0;
      let best = "";
      let bestTop = -Infinity;
      for (const id of list) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= innerHeight / 2 && top > bestTop) {
          best = id;
          bestTop = top;
        }
      }
      setActive(best);
    };
    const onScroll = () => {
      queued ||= requestAnimationFrame(measure);
    };
    measure();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(queued);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [key]);

  return active;
}
