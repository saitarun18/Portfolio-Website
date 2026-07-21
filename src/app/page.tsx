import { Hero } from "@/components/sections/hero";
import { StatsStrip } from "@/components/sections/stats-strip";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { CtaSection } from "@/components/sections/cta-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <TechMarquee />
      <FeaturedProjects />
      <CtaSection />
    </>
  );
}
