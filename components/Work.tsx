import { BellaProject } from "./BellaProject";
import { Demos } from "./Demos";
import { Projects } from "./Projects";
import { container, Heading } from "./Section";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative isolate overflow-clip py-16 lg:py-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(46rem_40rem_at_90%_18rem,#2b1f63_0%,transparent_70%),radial-gradient(52rem_44rem_at_5%_50rem,#10205c_0%,transparent_70%)]"
      />
      <div className={container}>
        <Heading id="work-title">Go on, try it.</Heading>
        <div className="mt-7 lg:mt-10">
          <Demos />
        </div>
        <BellaProject />
        <Projects />
      </div>
    </section>
  );
}
