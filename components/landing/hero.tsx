import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_URL } from "./content";
import { primaryButton, textLink } from "./styles";

export function HeroSection() {
  return (
    <section className="bg-brand-dark px-6 pb-24 pt-40 text-primary-foreground md:pb-32 md:pt-48">
      <div className="mx-auto max-w-6xl">
        <h1 className="max-w-[14ch] text-5xl font-semibold leading-[1.02] tracking-tight text-balance md:text-7xl lg:text-8xl">
          Navigate your{" "}
          <span className="underline decoration-accent decoration-[0.1em] underline-offset-[0.14em] [text-decoration-skip-ink:none]">
            tech career
          </span>{" "}
          as a student.
        </h1>

        <p className="mt-8 max-w-[54ch] text-lg leading-relaxed text-primary-foreground/80 text-pretty md:text-xl">
          Get sharp at DSA, win hackathons, learn from alumni at companies like Google and Meta,
          and build a portfolio of real shipped work before you graduate.
        </p>

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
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
    </section>
  );
}
