import { steps } from "@/lib/content";
import { Reveal } from "./Reveal";
import { container, Heading } from "./Section";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-t border-white/10 py-20 lg:py-28">
      <div className={container}>
        <Heading id="process-title">How it works</Heading>
        <Reveal className="mt-12 lg:mt-16">
          <ol className="grid lg:grid-cols-4">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="relative pb-10 pl-16 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-20"
              >
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-[1.3125rem] top-0 w-0.5 bg-volt lg:bottom-auto lg:left-0 lg:right-0 lg:top-[1.3125rem] lg:h-0.5 lg:w-auto"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 grid size-11 place-items-center rounded-full bg-volt font-display text-lg font-semibold"
                >
                  {i + 1}
                </span>
                <h3 className="pt-1.5 text-2xl font-medium lg:pt-0">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed">{step.lead}</p>
                <p className="mt-2 leading-relaxed text-mist">{step.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
