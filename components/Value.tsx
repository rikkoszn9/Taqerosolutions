import { values } from "@/lib/content";
import { Reveal } from "./Reveal";
import { container, Heading } from "./Section";

export function Value() {
  return (
    <section aria-labelledby="value-title" className="border-t border-white/10 bg-coal py-20 lg:py-28">
      <div className={`${container} grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Heading id="value-title">Your Business Deserves Smarter Systems.</Heading>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">
            Good people lose hours every week to work a well-built system could do. We find that
            work and take it off their hands.
          </p>
        </div>
        <Reveal>
          <dl className="divide-y divide-line border-y border-line">
            {values.map((v) => (
              <div key={v.title} className="grid gap-1.5 py-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8">
                <dt className="font-display text-xl font-medium leading-snug">{v.title}</dt>
                <dd className="leading-relaxed text-mist">{v.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
