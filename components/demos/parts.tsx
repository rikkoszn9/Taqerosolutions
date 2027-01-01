"use client";

import { ArrowLeft } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import type { Level } from "@/lib/demos/leads";

/** What every demo receives from the showcase around it. */
export type DemoProps = { onEngage: () => void };

const levels: Record<Level, { tag: string; bars: number }> = {
  High: { tag: "bg-alert text-black", bars: 3 },
  Medium: { tag: "bg-iris text-black", bars: 2 },
  Low: { tag: "bg-[#343843] text-white", bars: 1 },
};

/** Priority shown by colour, bars and word, so it never relies on colour alone. */
export function PriorityTag({ level }: { level: Level }) {
  const { tag, bars } = levels[level];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-[0.8125rem] font-medium leading-none ${tag}`}
    >
      <span className="flex items-end gap-0.5" aria-hidden="true">
        {[5, 8, 11].map((height, i) => (
          <span
            key={height}
            className={`w-[3px] rounded-sm bg-current ${i < bars ? "" : "opacity-30"}`}
            style={{ height }}
          />
        ))}
      </span>
      {level}
    </span>
  );
}

/**
 * List on the left, detail on the right. On small screens the detail
 * replaces the list, with a button to go back.
 */
export function useMasterDetail() {
  const [open, setOpen] = useState(false);
  const detail = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const isSmall = () => !matchMedia("(min-width: 64rem)").matches;

  return {
    open,
    detail,
    show() {
      if (!isSmall()) return;
      opener.current = document.activeElement as HTMLElement | null;
      setOpen(true);
      requestAnimationFrame(() => {
        detail.current?.focus({ preventScroll: true });
        detail.current?.scrollIntoView({ block: "start" });
      });
    },
    back() {
      setOpen(false);
      requestAnimationFrame(() => opener.current?.focus());
    },
  };
}

export function BackButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="-ml-2 mb-2 inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sky lg:hidden"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      {children}
    </button>
  );
}

export const smallButton =
  "inline-flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 text-[0.95rem] font-medium transition-colors aria-disabled:opacity-60";
