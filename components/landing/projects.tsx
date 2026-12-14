import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "./content";
import { DepthReveal } from "./depth-reveal";
import { textLink } from "./styles";

export function Projects() {
  return (
    <section id="built" className="scroll-mt-4 bg-background px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-[18ch] text-4xl font-semibold leading-tight tracking-tight text-foreground text-balance md:text-6xl">
          Build things people actually use
        </h2>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted-foreground text-pretty">
          The strongest line on a CV is a link to something live. Hub squads ship real tools for
          the department, and everyone who builds one leaves with work they can show a recruiter.
          Here is what members shipped this session.
        </p>

        <div className="mt-20 flex flex-col gap-28 md:mt-24 md:gap-40">
          {PROJECTS.map((project) => (
            <article key={project.name}>
              <DepthReveal>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="block overflow-hidden rounded-xl border border-border shadow-[0_24px_60px_-30px_var(--brand-dark)]"
                >
                  <Image
                    src={project.screenshot.src}
                    alt=""
                    width={800}
                    height={506}
                    sizes="(min-width: 1152px) 1104px, 100vw"
                    className="h-auto w-full"
                  />
                </a>
              </DepthReveal>

              <div className="mt-10 grid gap-8 md:grid-cols-12 md:gap-12">
                <div className="md:col-span-5">
                  <h3 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                    {project.name}
                  </h3>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${textLink} mt-3 text-foreground`}
                  >
                    {project.linkLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
                <div className="md:col-span-7">
                  <p className="max-w-[56ch] text-lg leading-relaxed text-muted-foreground text-pretty">
                    {project.summary}
                  </p>
                  <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-6">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="flex flex-col-reverse">
                        <dt className="mt-1 text-sm text-muted-foreground">{metric.label}</dt>
                        <dd className="text-3xl font-semibold tracking-tight text-foreground tabular-nums">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
