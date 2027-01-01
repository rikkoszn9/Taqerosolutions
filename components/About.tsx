import Link from "next/link";
import { buttonStyles, container } from "./Section";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-volt py-20 lg:py-32">
      <div className={`${container} grid gap-10 lg:grid-cols-2 lg:gap-20`}>
        <h2
          id="about-title"
          className="text-[2.5rem] font-semibold leading-[1.03] tracking-[-0.025em] sm:text-[3.5rem] lg:text-[4rem]"
        >
          Making Business Smarter Through AI.
        </h2>
        <div className="max-w-xl space-y-5 text-lg leading-relaxed lg:pt-3">
          <p>
            Taqero Solutions helps businesses use AI and automation to streamline operations,
            improve customer experiences and unlock new growth opportunities.
          </p>
          <p>
            We believe the tools that change how companies work should be within reach of every
            ambitious business, not only the largest ones. So we turn fast-moving technology into
            dependable systems that fit the way you already operate.
          </p>
          <p>
            We measure our work by what it does for you: hours returned to your team, customers
            answered sooner and opportunities followed up. If a project won’t deliver that, we’d
            rather say so at the start.
          </p>
          <Link href="/#enquire" className={`${buttonStyles.light} !mt-8`}>
            Work With Us
          </Link>
        </div>
      </div>
    </section>
  );
}
