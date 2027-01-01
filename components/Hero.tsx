import { HeroScene } from "./HeroScene";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex flex-col justify-center overflow-hidden pb-28 pt-2 text-center sm:pt-10 lg:min-h-[calc(100svh-4.5rem)] lg:pb-8 lg:pt-2"
    >
      <h1 className="px-4 text-[clamp(2rem,10.2vw,4.25rem)] font-semibold leading-[1] tracking-[-0.035em] lg:flex lg:justify-center lg:gap-[0.26em] lg:text-[clamp(3.25rem,5.2vw,5.75rem)]">
        {["Automate Smarter.", "Grow Faster."].map((line, i) => (
          <span key={line} className="block overflow-clip pb-[0.12em]">
            <span className="rise block" style={{ animationDelay: `${i * 0.12}s` }}>
              {line}
            </span>
          </span>
        ))}
      </h1>
      <p className="rise mx-auto mt-2 px-5 text-lg text-[#c6c9d2] lg:text-xl" style={{ animationDelay: "0.3s" }}>
        AI chatbots and business automation.
      </p>
      <HeroScene />
    </section>
  );
}
