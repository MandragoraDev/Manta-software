"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { ProjectVisual } from "./project-visual";

type ProjectCardProps = {
  project: Project;
  /** "wide": imagen y texto lado a lado en desktop. */
  layout?: "stacked" | "wide";
  className?: string;
};

export function ProjectCard({ project, layout = "stacked", className }: ProjectCardProps) {
  const { t, l } = useI18n();
  const wide = layout === "wide";

  return (
    <Link
      href={`/proyectos/${project.slug}`}
      className={cn("group block h-full rounded-3xl", className)}
      aria-label={`${project.name} — ${l(project.title)}`}
    >
      <SpotlightCard className="h-full" innerClassName={cn("flex flex-col", wide && "lg:flex-row")}>
        <div
          className={cn(
            "relative overflow-hidden border-b border-line",
            wide && "lg:w-[58%] lg:shrink-0 lg:border-b-0 lg:border-r",
          )}
        >
          <ProjectVisual
            project={project}
            className="transition-transform duration-[1200ms] ease-out-expo will-change-transform group-hover:scale-[1.025]"
          />
        </div>

        <div className={cn("flex flex-1 flex-col gap-4 p-6 sm:p-8", wide && "lg:justify-center lg:p-10")}>
          <div className="flex items-center gap-3 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-subtle">
            <span>{t.projectsPage.filters[project.category]}</span>
            <span className="h-px w-4 bg-line-strong" />
            <span>{project.year}</span>
          </div>
          <div>
            <h3 className={cn("font-display font-normal text-fg", wide ? "text-4xl sm:text-5xl" : "text-[2.1rem]")}>
              {project.name}
            </h3>
            <p className="mt-2 leading-snug text-fg/75">{l(project.title)}</p>
          </div>
          <p className={cn("leading-relaxed text-muted", !wide && "line-clamp-2")}>{l(project.summary)}</p>
          <div className="mt-auto flex items-end justify-between gap-4 pt-2">
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-line px-2.5 py-1 font-mono text-[0.66rem] text-subtle"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg/80 transition-[background-color,color,border-color] duration-500 ease-out-expo group-hover:border-fg group-hover:bg-fg group-hover:text-canvas">
              <ArrowUpRight className="size-4" />
              <span className="sr-only">{t.common.viewCase}</span>
            </span>
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}
