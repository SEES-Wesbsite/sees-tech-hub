import { ALUMNI_COMPANIES } from "./content";
import { Reveal } from "./reveal";
import { StaggerList } from "./stagger-list";

export function Career() {
  return (
    <div id="career" className="scroll-mt-4">
      {/* Alumni talks */}
      <section className="bg-secondary px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="max-w-[16ch] text-4xl font-semibold leading-tight tracking-tight text-foreground text-balance md:text-5xl">
              Learn from UNILAG alumni in Big Tech
            </h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-foreground/75 text-pretty">
              Engineers who sat in the same lecture halls now build products at some of the most
              demanding companies in the world. They come back for talks and mentorship sessions,
              and you get to ask them how they got there.
            </p>
          </div>
          <StaggerList
            items={ALUMNI_COMPANIES}
            label="Companies our alumni work at"
            className="flex flex-col gap-3"
            itemClassName="text-4xl font-semibold tracking-tight text-foreground md:text-5xl"
          />
        </div>
      </section>

      {/* DSA sprints */}
      <section className="bg-brand-dark px-6 py-24 text-primary-foreground md:py-32">
        <Reveal variant="fade" className="mx-auto max-w-6xl">
          <h2 className="max-w-[18ch] text-4xl font-semibold leading-tight tracking-tight text-balance md:text-6xl">
            Stop preparing for technical interviews alone
          </h2>
          <p className="mt-10 max-w-[60ch] text-lg leading-relaxed text-primary-foreground/80 text-pretty md:text-xl">
            DSA sprints put you in a squad that works through the same problems on the same clock.
            Instead of grinding LeetCode on your own, you race other students, compare approaches
            and get feedback on your code from your peers.
          </p>
        </Reveal>
      </section>

      {/* Hackathons */}
      <section className="bg-background px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
          <Reveal variant="slide" className="lg:col-span-5">
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-foreground text-balance md:text-5xl">
              Win hackathons with a squad behind you
            </h2>
          </Reveal>
          <Reveal variant="slide" delay={0.15} className="lg:col-span-7">
            <p className="max-w-[56ch] text-lg leading-relaxed text-muted-foreground text-pretty">
              Weekend building sprints where developers and designers team up to take an idea all
              the way to a deployed product. We match you with a team, senior students mentor you
              through it, and the best builds win prizes.
            </p>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted-foreground text-pretty">
              Win or lose, you leave with a live project, a stack you learned under pressure, and
              something better than a list of courses to put on your portfolio.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
