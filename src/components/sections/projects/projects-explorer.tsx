"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { projects, type ProjectCategory } from "@/data/projects";
import { useI18n } from "@/i18n/provider";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ProjectCard } from "@/components/projects/project-card";
import { PageHeader } from "@/components/sections/shared/page-header";

type Filter = "all" | ProjectCategory;
const filters: Filter[] = ["all", "web", "ecommerce", "systems", "ai"];

export function ProjectsHeader() {
  const { t } = useI18n();
  return <PageHeader eyebrow={t.projectsPage.eyebrow} title={t.projectsPage.title} subtitle={t.projectsPage.subtitle} />;
}

export function ProjectsExplorer() {
  const { t } = useI18n();
  const [active, setActive] = useState<Filter>("all");
  const visible = active === "all" ? projects : projects.filter((project) => project.category === active);
  const countFor = (filter: Filter) =>
    filter === "all" ? projects.length : projects.filter((project) => project.category === filter).length;

  return (
    <section className="container-page pb-24 sm:pb-32">
      <div
        role="group"
        aria-label={t.projectsPage.filterLabel}
        className="enter-up -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-2 [--d:0.5s] [scrollbar-width:none]"
      >
        <LayoutGroup id="project-filters">
          {filters.map((filter) => {
            const isActive = filter === active;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(filter)}
                className={cn(
                  "relative isolate flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300",
                  isActive ? "border-transparent text-canvas" : "border-line text-muted hover:border-line-strong hover:text-fg",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="filter-pill"
                    aria-hidden
                    className="absolute inset-0 -z-10 rounded-full bg-accent shadow-[0_0_24px_-4px_rgb(34_211_238/0.6)]"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                ) : null}
                {t.projectsPage.filters[filter]}
                <span className={cn("font-mono text-[0.68rem]", isActive ? "text-canvas/70" : "text-subtle")}>
                  {countFor(filter)}
                </span>
              </button>
            );
          })}
        </LayoutGroup>
      </div>

      <motion.div layout className="mt-10 grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 ? (
        <p className="mt-10 rounded-3xl border border-dashed border-line-strong p-12 text-center text-muted">
          {t.projectsPage.empty}
        </p>
      ) : null}
    </section>
  );
}
