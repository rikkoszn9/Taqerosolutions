import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";
import { container, Heading } from "./Section";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 lg:py-28">
      <div className={`${container} grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <Heading id="faq-title">Quick answers</Heading>
        <div className="space-y-2.5">
          {faqs.map((faq) => (
            <details key={faq.q} name="faq" className="faq glass group rounded-2xl">
              <summary className="flex min-h-15 list-none items-center justify-between gap-5 px-5 py-4 text-lg font-medium leading-snug">
                {faq.q}
                <Plus
                  className="size-5 shrink-0 text-sky transition-transform duration-300 group-open:rotate-[135deg]"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-[#c6c9d2]">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
