import { projects } from "@/lib/projects";

/** Real work from lib/projects.ts. Renders nothing until there is some. */
export function Projects() {
  if (projects.length === 0) return null;

  return (
    <div className="mt-20 lg:mt-28">
      <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">Projects</h3>
      <div className="mt-10 space-y-16 lg:space-y-24">
        {projects.map((project) => (
          <article
            key={project.title}
            className={`grid items-center gap-8 ${project.image ? "lg:grid-cols-[7fr_5fr] lg:gap-14" : "border-t border-line pt-8"}`}
          >
            {project.image && (
              <img
                src={project.image.src}
                alt={project.image.alt}
                width={1600}
                height={1000}
                loading="lazy"
                className="aspect-[16/10] w-full rounded-2xl border border-line object-cover object-top"
              />
            )}
            <div className="max-w-2xl">
              <h4 className="font-display text-2xl font-medium sm:text-3xl">{project.title}</h4>
              <p className="mt-1.5 text-mist">
                {project.kind} for {project.client}
              </p>
              <dl className="mt-5 space-y-4 leading-relaxed">
                <div>
                  <dt className="font-medium">The problem</dt>
                  <dd className="text-mist">{project.problem}</dd>
                </div>
                <div>
                  <dt className="font-medium">What we built</dt>
                  <dd className="text-mist">{project.solution}</dd>
                </div>
                {project.tools.length > 0 && (
                  <div>
                    <dt className="font-medium">Tools</dt>
                    <dd className="text-mist">{project.tools.join(", ")}</dd>
                  </div>
                )}
              </dl>
              {project.link && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex min-h-11 items-center font-medium text-sky underline decoration-sky/40 underline-offset-[6px] hover:text-white"
                >
                  {project.link.label}
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
