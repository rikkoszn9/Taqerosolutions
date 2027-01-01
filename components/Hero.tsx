import Link from "next/link";
import { buttonStyles, container } from "./Section";
import { WorkflowDemo } from "./WorkflowDemo";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_38rem_at_78%_45%,#14286e_0%,transparent_70%)]"
      />
      <div
        className={`${container} grid items-center gap-12 pb-20 pt-14 lg:min-h-[calc(100svh-4.5rem)] lg:max-h-[56rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-14 lg:py-16`}
      >
        <div>
          <h1 className="text-[clamp(2.6rem,11.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] lg:text-[clamp(2.75rem,4.3vw,3.9rem)]">
            <span className="block">Automate Smarter.</span>
            <span className="block">Grow Faster.</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-[#c6c9d2]">
            We help businesses save time, reduce repetitive work and scale operations through
            intelligent AI automation and custom AI chatbot solutions.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/#enquire" className={buttonStyles.primary}>
              Work With Us
            </Link>
            <Link href="/#services" className={buttonStyles.secondary}>
              Explore Our Services
            </Link>
          </div>
        </div>
        <WorkflowDemo />
      </div>
    </section>
  );
}
