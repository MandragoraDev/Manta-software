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
            className="transition-transform duration-[900ms] ease-out-expo will-change-transform group-hover:scale-[1.045]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        <div className={cn("flex flex-1 flex-col gap-4 p-6 sm:p-8", wide && "lg:justify-center lg:p-10")}>
          <div className="flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-subtle">
            <span className="text-accent">{t.projectsPage.filters[project.category]}</span>
            <span className="h-px w-4 bg-line-strong" />
            <span>{project.year}</span>
          </div>
          <div>
            <h3 className={cn("font-semibold text-fg", wide ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[1.7rem]")}>
              {project.name}
            </h3>
            <p className="mt-2 text-lg leading-snug text-fg/75">{l(project.title)}</p>
          </div>
          <p className={cn("leading-relaxed text-muted", !wide && "line-clamp-2")}>{l(project.summary)}</p>
          <div className="mt-auto flex items-end justify-between gap-4 pt-2">
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[0.68rem] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg transition-[background-color,color,border-color,transform] duration-500 ease-out-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-canvas">
              <ArrowUpRight className="size-5" />
              <span className="sr-only">{t.common.viewCase}</span>
            </span>
          </div>
        </div>
      </SpotlightCard>
    </Link>
  );
}
