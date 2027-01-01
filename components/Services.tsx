import { services } from "@/lib/content";
import { container, Heading } from "./Section";
import { ServiceArt } from "./ServiceArt";
import { ServiceLink } from "./ServiceLink";
import { Tilt } from "./Tilt";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="py-20 lg:py-28">
      <div className={container}>
        <Heading id="services-title">What we build</Heading>
        <div className="snap-row mt-8 lg:mt-12">
          {services.map((service, i) => (
            <Tilt key={service.title} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <ServiceLink
                option={service.option}
                className="flex h-full flex-col rounded-[1.75rem] p-6 sm:p-7"
              >
                <ServiceArt name={service.icon} />
                <h3 className="mt-6 text-2xl font-medium leading-tight">{service.title}</h3>
                <p className="mt-1.5 text-[#c6c9d2]">{service.text}</p>
              </ServiceLink>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
