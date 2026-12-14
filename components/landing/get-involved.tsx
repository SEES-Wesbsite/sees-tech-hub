import { ArrowUpRight } from "lucide-react";
import { WAYS_IN } from "./content";
import { textLink } from "./styles";

export function GetInvolved() {
  return (
    <section id="get-involved" className="scroll-mt-4 bg-background px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
        <h2 className="text-4xl font-semibold leading-tight tracking-tight text-foreground text-balance md:text-5xl lg:col-span-5">
          Get involved
        </h2>

        <ul className="flex flex-col gap-12 lg:col-span-7">
          {WAYS_IN.map((way) => (
            <li key={way.title}>
              <h3 className="text-xl font-semibold text-foreground">{way.title}</h3>
              <p className="mt-2 max-w-[52ch] text-muted-foreground">{way.body}</p>
              <a
                href={way.href}
                {...(way.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`${textLink} mt-2 text-brand`}
              >
                {way.cta}
                {way.external && (
                  <>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
