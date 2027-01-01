import { Filter, Headphones, MessageCircle, Puzzle, Workflow, type LucideIcon } from "lucide-react";
import { services, type ServiceIcon } from "@/lib/content";
import { Reveal } from "./Reveal";
import { container, Heading } from "./Section";
import { ServiceLink } from "./ServiceLink";

const icons: Record<ServiceIcon, LucideIcon> = {
  chat: MessageCircle,
  workflow: Workflow,
  filter: Filter,
  support: Headphones,
  custom: Puzzle,
};

export function Services() {
  const [featured, ...rest] = services;

  return (
    <section id="services" aria-labelledby="services-title" className="py-20 lg:py-28">
      <div className={container}>
        <div className="max-w-2xl">
          <Heading id="services-title">AI systems that do useful work</Heading>
          <p className="mt-5 text-lg leading-relaxed text-mist">
            Start with one service or combine several. Each is built around your business and the
            tools you already use.
          </p>
        </div>

        <Reveal className="mt-12 grid gap-4 md:grid-cols-2">
          <article className="grid overflow-hidden rounded-2xl border border-line bg-coal transition-colors hover:border-[#4a5fae] md:col-span-2 md:grid-cols-2">
            <CardBody {...featured} large />
            <ChatExample />
          </article>
          {rest.map((service) => (
            <article
              key={service.title}
              className="flex rounded-2xl border border-line bg-coal transition-colors hover:border-[#4a5fae]"
            >
              <CardBody {...service} />
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function CardBody({
  title,
  text,
  cta,
  option,
  icon,
  large = false,
}: (typeof services)[number] & { large?: boolean }) {
  const Icon = icons[icon];
  return (
    <div className={`flex flex-col p-6 sm:p-8 ${large ? "lg:p-12" : ""}`}>
      <Icon className="size-7 text-sky" strokeWidth={1.5} aria-hidden="true" />
      <h3
        className={`mt-5 font-medium leading-tight ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}
      >
        {title}
      </h3>
      <p className={`mb-5 mt-3 max-w-[32rem] leading-relaxed text-mist ${large ? "text-lg" : ""}`}>
        {text}
      </p>
      <div className="mt-auto">
        <ServiceLink option={option}>{cta}</ServiceLink>
      </div>
    </div>
  );
}

function ChatExample() {
  const bubble = "max-w-[88%] rounded-2xl px-4 py-3 text-[0.95rem] leading-snug";
  return (
    <figure className="flex flex-col justify-center gap-3 border-t border-line bg-slate p-6 sm:p-8 md:border-l md:border-t-0 lg:p-12">
      <p className={`${bubble} self-end rounded-br-sm bg-volt`}>
        Hi, do you install heat pumps in older houses?
      </p>
      <p className={`${bubble} self-start rounded-bl-sm bg-black`}>
        Yes, often. It depends on insulation and radiators, so we start with a home survey. Would
        you like to book one?
      </p>
      <p className={`${bubble} self-end rounded-br-sm bg-volt`}>Yes please, next week if possible.</p>
      <p className={`${bubble} self-start rounded-bl-sm bg-black`}>
        Tuesday at 10:00 or Thursday at 14:00 are free. Which suits you?
      </p>
      <figcaption className="mt-2 text-sm text-mist">
        Illustrative conversation for a heating company
      </figcaption>
    </figure>
  );
}
