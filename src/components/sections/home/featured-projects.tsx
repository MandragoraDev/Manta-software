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
    <section className="relative border-t border-line py-28 sm:py-36">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={t.featured.eyebrow} title={t.featured.title} subtitle={t.featured.subtitle} />
          <ButtonLink href="/proyectos" variant="secondary" arrow className="shrink-0 self-start lg:self-end">
            {t.featured.cta}
          </ButtonLink>
        </div>

        <div className="mt-16 grid gap-3 lg:grid-cols-2">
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
