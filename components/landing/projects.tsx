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

        <div className="mt-16 flex flex-col gap-24 md:mt-20 md:gap-32">
          {PROJECTS.map((project, index) => (
            <article
              key={project.name}
              className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
            >
              <DepthReveal
                className={`lg:col-span-7 ${index % 2 === 1 ? "lg:order-last" : ""}`}
              >
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="block overflow-hidden rounded-lg border border-border shadow-[0_24px_60px_-30px_var(--brand-dark)]"
                >
                  <Image
                    src={project.screenshot.src}
                    alt=""
                    width={800}
                    height={506}
                    sizes="(min-width: 1024px) 620px, 100vw"
                    className="h-auto w-full"
                  />
                </a>
              </DepthReveal>

              <div className="lg:col-span-5">
                <h3 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                  {project.name}
                </h3>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${textLink} mt-2 text-foreground`}
                >
                  {project.linkLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-muted-foreground text-pretty">
                  {project.summary}
                </p>
                <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-6">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
