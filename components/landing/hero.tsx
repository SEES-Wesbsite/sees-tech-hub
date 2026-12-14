import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, WHATSAPP_URL } from "./content";
import { primaryButton, textLink } from "./styles";

export function HeroSection() {
  const [front, back] = PROJECTS;

  return (
    <section className="overflow-hidden border-b border-border bg-background px-6 pb-20 pt-32 text-foreground md:pb-28 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h1 className="max-w-[14ch] text-5xl font-semibold leading-[1.02] tracking-tight text-balance md:text-6xl lg:text-7xl">
            Navigate your{" "}
            <span className="underline decoration-accent decoration-[0.12em] underline-offset-[0.14em] [text-decoration-skip-ink:none]">
              tech career
            </span>{" "}
            as a student.
          </h1>

          <p className="mt-8 max-w-[48ch] text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
            Get sharp at DSA, win hackathons, learn from alumni at companies like Google and Meta,
            and build a portfolio of real shipped work before you graduate.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={primaryButton}>
              Join the WhatsApp community
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href="#built" className={textLink}>
              See what members have built
            </a>
          </div>
        </div>

        {/* Two shipped projects, stacked and tilted in 3D */}
        <a
          href="#built"
          aria-label="See what members have built"
          className="relative hidden aspect-[5/4] [perspective:1600px] md:block lg:col-span-6"
        >
          <div className="absolute right-0 top-0 w-[78%] [transform:rotateY(-22deg)_rotateX(6deg)_translateZ(-80px)] [transform-origin:100%_50%]">
            <Image
              src={back.screenshot.src}
              alt=""
              width={800}
              height={506}
              sizes="(min-width: 1024px) 440px, 78vw"
              className="h-auto w-full rounded-lg border border-border shadow-[0_30px_60px_-30px_var(--brand-dark)]"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-[82%] [transform:rotateY(-14deg)_rotateX(4deg)] [transform-origin:0%_50%]">
            <Image
              src={front.screenshot.src}
              alt=""
              width={800}
              height={506}
              priority
              sizes="(min-width: 1024px) 460px, 82vw"
              className="h-auto w-full rounded-lg border border-border shadow-[0_40px_80px_-30px_var(--brand-dark)]"
            />
          </div>
        </a>
      </div>
    </section>
  );
}
