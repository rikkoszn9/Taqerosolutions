import type { CSSProperties } from "react";
import { container } from "./Section";

const statement =
  "We take the repetitive work off your team, so your people can do the work that needs people.";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-clip bg-volt py-24 lg:py-40">
      <div aria-hidden="true" className="about-light" />
      <div className={`${container} relative`}>
        <h2 id="about-title" className="text-xl font-medium lg:text-2xl">
          Making Business Smarter Through AI.
        </h2>
        <p className="mt-5 max-w-5xl font-display text-[clamp(2.1rem,8.4vw,4.75rem)] font-semibold leading-[1.06] tracking-[-0.03em]">
          {statement.split(" ").map((word, i) => (
            <span key={i} className="word" style={{ "--i": i } as CSSProperties}>
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
