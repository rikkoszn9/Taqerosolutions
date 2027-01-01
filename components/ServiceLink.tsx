"use client";

import type { ReactNode } from "react";
import type { Enquiry, ServiceOption } from "@/lib/enquiry";

export const SERVICE_EVENT = "taqero:service";
export type ServiceEventDetail = { option: ServiceOption; note?: string; fill?: Partial<Enquiry> };

const textLink =
  "inline-flex min-h-11 items-center font-medium text-sky underline decoration-sky/40 underline-offset-[6px] transition-colors hover:text-white hover:decoration-white";

/**
 * Jumps to the enquiry form with this service already selected.
 * `note` is placed in "Additional information" if that field is still empty.
 */
export function ServiceLink({
  option,
  note,
  className = textLink,
  children,
}: {
  option: ServiceOption;
  note?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href="#enquire"
      onClick={() => {
        const detail: ServiceEventDetail = { option, note };
        window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail }));
      }}
      className={className}
    >
      {children}
    </a>
  );
}

export const CONSULTATION_NOTE = "I’d like to book a free consultation.";
