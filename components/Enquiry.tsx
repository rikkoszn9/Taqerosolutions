import { EnquiryForm } from "./EnquiryForm";
import { container } from "./Section";

export function Enquiry() {
  return (
    <section id="enquire" aria-labelledby="enquire-title" className="relative isolate overflow-clip py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(44rem_40rem_at_12%_30%,#14286e_0%,transparent_70%)]"
      />
      <div className={`${container} grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2
            id="enquire-title"
            className="text-[clamp(2.5rem,11vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.03em]"
          >
            Let’s build yours.
          </h2>
          <p className="mt-3 text-lg text-[#c6c9d2]">A few sentences are enough.</p>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
