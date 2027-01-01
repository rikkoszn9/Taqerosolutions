import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { container } from "./Section";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const { entity, address, registration, updated } = site.legal;
  return (
    <article className={`${container} py-16 lg:py-24`}>
      <h1 className="text-[2.5rem] font-semibold leading-[1.05] tracking-tight sm:text-[3.25rem]">
        {title}
      </h1>
      <p className="mt-4 text-mist">Last updated {updated}</p>
      {(entity || address || registration) && (
        <p className="mt-2 text-mist">
          {[entity, address, registration].filter(Boolean).join(", ")}
        </p>
      )}
      <div className="mt-12 max-w-[42rem] space-y-4 leading-relaxed text-[#d3d6de] [&_a]:text-white [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:text-white">
        {children}
      </div>
    </article>
  );
}

export function ContactLine() {
  return site.contactEmail ? (
    <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
  ) : (
    <a href="/#enquire">our enquiry form</a>
  );
}
