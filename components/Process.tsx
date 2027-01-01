import { steps } from "@/lib/content";
import { container, Heading } from "./Section";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="py-20 lg:py-28">
      <div className={container}>
        <Heading id="process-title">How it works</Heading>
        <ol className="process relative mt-10 grid gap-9 pl-16 lg:mt-16 lg:grid-cols-4 lg:gap-8 lg:pl-0 lg:pt-20">
          <span aria-hidden="true" className="process-track" />
          <span aria-hidden="true" className="process-track process-fill" />
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-16 -top-0.5 grid size-11 place-items-center rounded-full bg-volt font-display text-lg font-semibold shadow-[0_0_1.8rem_#2f5bffb0] lg:-top-20 lg:left-0"
              >
                {i + 1}
              </span>
              <h3 className="text-2xl font-medium lg:text-3xl">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-1 text-lg text-mist">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
