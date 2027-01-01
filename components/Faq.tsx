import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";
import { container, Heading } from "./Section";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-white/10 bg-coal py-20 lg:py-28">
      <div className={`${container} grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <Heading id="faq-title">Questions businesses ask us first</Heading>
        <div className="border-t border-line">
          {faqs.map((faq) => (
            <details key={faq.q} name="faq" className="faq group border-b border-line">
              <summary className="flex list-none items-center justify-between gap-6 py-5 text-lg font-medium leading-snug transition-colors hover:text-sky">
                {faq.q}
                <Plus
                  className="size-5 shrink-0 text-sky transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="max-w-[40rem] pb-6 pr-6 leading-relaxed text-mist">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
