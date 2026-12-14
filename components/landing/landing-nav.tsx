import Link from "next/link";
import { Logo } from "@/components/ui/logo";

const LINKS = [
  { href: "#built", label: "Projects" },
  { href: "#career", label: "Career" },
  { href: "#get-involved", label: "Get involved" },
];

export function LandingNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" aria-label="SEES Tech Hub home" className="flex min-h-11 items-center gap-2.5 text-primary-foreground">
          <Logo variant="logomark" className="h-9 w-9" />
          <span className="whitespace-nowrap text-lg font-semibold tracking-tight">SEES Tech Hub</span>
        </Link>
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center text-sm font-medium text-primary-foreground/80 transition-colors duration-150 hover:text-primary-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
