import { FeaturedProjects } from "@/components/sections/home/featured-projects";
import { Hero } from "@/components/sections/home/hero";
import { ServicesBento } from "@/components/sections/home/services-bento";
import { Situations } from "@/components/sections/home/situations";
import { FinalCta } from "@/components/sections/shared/final-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Situations />
      <ServicesBento />
      <FeaturedProjects />
      <FinalCta />
    </>
  );
}
