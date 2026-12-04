import { FeaturedProjects } from "@/components/sections/home/featured-projects";
import { Hero } from "@/components/sections/home/hero";
import { Metrics } from "@/components/sections/home/metrics";
import { ProcessTimeline } from "@/components/sections/home/process-timeline";
import { ServicesBento } from "@/components/sections/home/services-bento";
import { TechMarquee } from "@/components/sections/home/tech-marquee";
import { FinalCta } from "@/components/sections/shared/final-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <ServicesBento />
      <FeaturedProjects />
      <ProcessTimeline />
      <Metrics />
      <FinalCta />
    </>
  );
}
