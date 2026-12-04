"use client";

import { featuredProjects } from "@/data/projects";
import { useI18n } from "@/i18n/provider";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectCard } from "@/components/projects/project-card";

export function FeaturedProjects() {
  const { t } = useI18n();
  const [first, ...rest] = featuredProjects;

  return (
    <section className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-[40rem] bg-[radial-gradient(ellipse_at_center,rgb(99_102_241/0.1),transparent_65%)]"
      />
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={t.featured.eyebrow} title={t.featured.title} subtitle={t.featured.subtitle} />
          <ButtonLink href="/proyectos" variant="secondary" arrow className="shrink-0 self-start lg:self-end">
            {t.featured.cta}
          </ButtonLink>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {first ? (
            <Reveal className="lg:col-span-2">
              <ProjectCard project={first} layout="wide" />
            </Reveal>
          ) : null}
          {rest.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.1}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
