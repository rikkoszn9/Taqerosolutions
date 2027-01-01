import { buttonStyles } from "./Section";

const BELLA_URL = "https://claude.ai/artifact/EYQcYqnVVdFURmC9H49Rgu";

const treatments = [
  ["Facial treatment", "CHF 90"],
  ["Deep cleansing facial", "CHF 120"],
  ["Eyebrow shaping", "CHF 30"],
  ["Eyelash lift", "CHF 75"],
  ["Relaxation massage", "CHF 100"],
];

/** The full demo project: a salon receptionist on a page of its own. */
export function BellaProject() {
  return (
    <div className="mt-20 lg:mt-28">
      <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">Now a finished one</h3>
      <article className="stage mt-7 grid overflow-hidden rounded-[1.5rem] border border-white/15 bg-black lg:grid-cols-2">
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-12">
          <h4 className="font-display text-3xl font-medium leading-tight sm:text-4xl">
            Bella Beauty Studio
          </h4>
          <p className="mt-3 text-lg text-[#c6c9d2]">A fictional salon. A receptionist that never closes.</p>
          <div className="mt-7">
            <a href={BELLA_URL} target="_blank" rel="noopener" className={buttonStyles.primary}>
              Open the Bella demo
            </a>
          </div>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-mist">
            Sign in to Claude for live AI, which sends your messages to Claude. Otherwise you get
            prepared answers.
          </p>
        </div>
        <div className="bella-art">
          <div className="bella-arch">
            <svg
              viewBox="0 0 48 56"
              width="54"
              height="63"
              fill="none"
              stroke="#a47b3a"
              strokeWidth="1.5"
              strokeLinejoin="round"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M5 53V24a19 19 0 0 1 38 0v29z" />
              <path d="M24 44c-6-7-6-16 0-24 6 8 6 17 0 24z" />
              <path d="M24 44c-9-1-13-8-13-15 7 1 12 7 13 15zM24 44c9-1 13-8 13-15-7 1-12 7-13 15zM16 48.5h16" />
            </svg>
            <p className="bella-name">Bella Beauty Studio</p>
            <ul>
              {treatments.map(([name, price]) => (
                <li key={name} className="bella-row">
                  <span>{name}</span>
                  <span>{price}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}
