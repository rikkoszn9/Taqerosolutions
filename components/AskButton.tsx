"use client";

import type { ReactNode } from "react";

export const ASSISTANT_EVENT = "taqero:assistant";

/** Opens the AI assistant from anywhere on the site. */
export function AskButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button type="button" aria-haspopup="dialog" className={className} onClick={() => window.dispatchEvent(new Event(ASSISTANT_EVENT))}>
      {children}
    </button>
  );
}
