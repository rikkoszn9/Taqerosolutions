import { Blocks, Clock, Cpu, Gauge, ShieldCheck, Target } from "lucide-react";
import { reasons } from "@/lib/content";
import { Reveal } from "./Reveal";
import { container, Heading } from "./Section";

const icons = [Blocks, Clock, Gauge, Cpu, Target, ShieldCheck];

export function Why() {
  return (
    <section id="why" aria-labelledby="why-title" className="border-t border-white/10 bg-coal py-20 lg:py-28">
      <div className={container}>
        <div className="max-w-2xl">
          <Heading id="why-title">Why Taqero Solutions?</Heading>
          <p className="mt-5 text-lg leading-relaxed text-mist">
            AI is easy to demo and harder to put to work. We focus on the second part.
          </p>
        </div>
        <Reveal>
          <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-y-14">
            {reasons.map((reason, i) => {
              const Icon = icons[i];
              return (
                <li key={reason.title}>
                  <Icon className="size-6 text-sky" strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-medium">{reason.title}</h3>
                  <p className="mt-2 leading-relaxed text-mist">{reason.text}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
