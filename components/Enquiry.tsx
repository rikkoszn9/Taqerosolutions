import { EnquiryForm } from "./EnquiryForm";
import { container, Heading } from "./Section";

const next = [
  { title: "We read it properly", text: "Your enquiry goes to a person, not into a sales sequence." },
  { title: "We talk it through", text: "We’ll ask about your process and what a good result looks like." },
  { title: "You get a clear proposal", text: "Scope, timeline and price, before you commit to anything." },
];

export function Enquiry() {
  return (
    <section id="enquire" aria-labelledby="enquire-title" className="py-20 lg:py-28">
      <div className={`${container} grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <div>
          <Heading id="enquire-title">Tell us what you’d like to automate</Heading>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">
            A few sentences are enough. You don’t need a technical brief or a finished plan.
          </p>
          <h3 className="mt-10 text-xl font-medium">What happens next</h3>
          <ol className="mt-5 max-w-md space-y-5 border-l-2 border-volt pl-6">
            {next.map((item) => (
              <li key={item.title}>
                <p className="font-medium">{item.title}</p>
                <p className="mt-0.5 leading-relaxed text-mist">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
