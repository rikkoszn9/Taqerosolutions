import { BellaProject } from "./BellaProject";
import { Demos } from "./Demos";
import { Projects } from "./Projects";
import { buttonStyles, container, Heading } from "./Section";
import { CONSULTATION_NOTE, ServiceLink } from "./ServiceLink";

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative isolate overflow-clip border-t border-white/10 py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(46rem_40rem_at_90%_22rem,#2b1f63_0%,transparent_70%),radial-gradient(52rem_44rem_at_5%_62rem,#10205c_0%,transparent_70%)]"
      />
      <div className={container}>
        <div className="max-w-2xl">
          <Heading id="work-title">Don’t take our word for it. Try it.</Heading>
          <p className="mt-5 text-lg leading-relaxed text-[#c6c9d2]">
            Pick one of three systems and use it the way a business would, then open Bella, our full
            demo project. The companies and people are made up, and nothing you type in these three
            is sent or saved.
          </p>
        </div>
        <div className="mt-10 lg:mt-12">
          <Demos />
        </div>

        <BellaProject />
        <Projects />

        <div className="mt-16 grid items-end gap-x-14 gap-y-7 border-t border-white/20 pt-12 lg:mt-24 lg:grid-cols-2 lg:pt-16">
          <h3 className="text-[2.25rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            Your business could be running smarter. Let’s build it.
          </h3>
          <div>
            <p className="max-w-xl text-lg leading-relaxed text-[#c6c9d2]">
              Each of these systems can be shaped around your customers, your tools and the way your
              team already works. Tell us what takes too long today, and we’ll suggest where to start.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ServiceLink option="Not Sure Yet" note={CONSULTATION_NOTE} className={buttonStyles.primary}>
                Book a Free Consultation
              </ServiceLink>
              <ServiceLink option="Custom AI Solution" className={buttonStyles.secondary}>
                Automate My Business
              </ServiceLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
