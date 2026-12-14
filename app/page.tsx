import { LandingNav } from "@/components/landing/landing-nav";
import { HeroSection } from "@/components/landing/hero";
import { Projects } from "@/components/landing/projects";
import { Career } from "@/components/landing/career";
import { TeamRoster } from "@/components/landing/team-roster";
import { GetInvolved } from "@/components/landing/get-involved";
import { Footer } from "@/components/landing/footer";
import type { Metadata } from "next";

const OG_IMAGE =
  "/api/og/default?title=Navigate%20your%20tech%20career%20as%20a%20student&description=DSA%20sprints%2C%20hackathons%2C%20alumni%20talks%20and%20real%20projects.";

export const metadata: Metadata = {
  title: "SEES Tech Hub - Navigate your tech career as a student",
  description:
    "DSA sprints, hackathons, alumni talks and real projects like SEES Games and Testbench, for SEES students at the University of Lagos.",
  openGraph: { images: [OG_IMAGE] },
  twitter: { images: [OG_IMAGE] },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-background text-foreground">
      <LandingNav />
      <main>
        <HeroSection />
        <Projects />
        <Career />
        <TeamRoster />
        <GetInvolved />
      </main>
      <Footer />
    </div>
  );
}
