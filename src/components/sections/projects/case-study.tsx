"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ExternalLink, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { getProject, projects, type ProjectCategory } from "@/data/projects";
import { format, useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";
import type { ServiceOption } from "@/lib/contact-schema";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";
import { ProjectVisual } from "@/components/projects/project-visual";
import { FinalCta } from "@/components/sections/shared/final-cta";

/** Paquete sugerido al pedir "algo similar" según la categoría del proyecto. */
const planForCategory: Record<ProjectCategory, ServiceOption> = {
  web: "growth",
  ecommerce: "growth",
  systems: "growth",
  ai: "scale",
};

function NarrativeBlock({
  id,
  index,
  title,
  subtitle,
  children,
}: {
  id: string;
  index: number;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <section id={id} className="scroll-mt-32">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-subtle">{String(index).padStart(2, "0")}</span>
          <span className="h-px flex-1 bg-line" />
        </div>
        <h2 className="mt-6 text-4xl text-fg sm:text-5xl">{title}</h2>
        {subtitle ? <p className="mt-2 text-muted">{subtitle}</p> : null}
        <div className="mt-8">{children}</div>
      </section>
    </Reveal>
  );
}

export function CaseStudy({ slug }: { slug: string }) {
  const { t, l } = useI18n();
  const project = getProject(slug);
  if (!project) return null;

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  const sections = [
    { id: "desafio", title: t.caseStudy.challenge },
    { id: "solucion", title: t.caseStudy.solution },
    { id: "arquitectura", title: t.caseStudy.architecture },
    { id: "resultados", title: t.caseStudy.results },
  ];

  const meta = [
    { label: t.caseStudy.client, value: l(project.client) },
    { label: t.caseStudy.industry, value: l(project.industry) },
    { label: t.caseStudy.year, value: project.year },
    { label: t.caseStudy.role, value: l(project.role) },
  ];

  const similarHref = `/contacto?plan=${planForCategory[project.category]}&ref=${project.slug}`;

  return (
    <>
      {/* Hero del proyecto */}
      <section className="relative isolate overflow-hidden pt-32 sm:pt-40">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(ellipse_55%_60%_at_30%_0%,rgb(255_255_255/0.04),transparent)]" />
        </div>

        <div className="container-page">
          <Link
            href="/proyectos"
            className="enter-up group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            {t.caseStudy.back}
          </Link>

          <div className="enter-up mt-10 flex flex-wrap items-center gap-3 font-mono text-xs [--d:0.08s]">
            <span className="rounded-full border border-line-strong px-3 py-1 uppercase tracking-[0.14em] text-muted">
              {t.projectsPage.filters[project.category]}
            </span>
            <span className="text-subtle">{project.year}</span>
          </div>

          <h1 className="enter-up mt-6 text-[clamp(3.2rem,8vw,7rem)] leading-[0.95] text-fg [--d:0.14s]">
            {project.name}
          </h1>
          <p className="enter-up mt-5 max-w-3xl font-display text-2xl italic text-muted [--d:0.22s] sm:text-[2rem]">
            {l(project.title)}
          </p>
          <p className="enter-up mt-6 max-w-2xl text-lg leading-relaxed text-muted [--d:0.3s]">{l(project.summary)}</p>

          <div className="enter-up mt-10 flex flex-col gap-3 [--d:0.38s] sm:flex-row">
            {project.demoUrl ? (
              <ButtonLink href={project.demoUrl} external size="lg" icon={<ExternalLink className="size-4" />}>
                {t.caseStudy.liveDemo}
              </ButtonLink>
            ) : (
              <ButtonLink
                href={whatsappLink(format(t.caseStudy.demoMessage, { project: project.name }))}
                external
                size="lg"
                icon={<MessageCircle className="size-4" />}
              >
                {t.caseStudy.requestDemo}
              </ButtonLink>
            )}
            <ButtonLink href={similarHref} variant="secondary" size="lg" arrow>
              {t.caseStudy.similar}
            </ButtonLink>
          </div>

          <dl className="enter-up mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line [--d:0.46s] lg:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label} className="bg-canvas/95 p-5 sm:p-6">
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-subtle">{item.label}</dt>
                <dd className="mt-2 text-sm leading-snug text-fg sm:text-base">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="container-page enter-fade mt-12 [--d:0.55s]">
          <div className="overflow-hidden rounded-2xl border border-line">
            <ProjectVisual project={project} priority sizes="100vw" />
          </div>
        </div>
      </section>

      {/* Narrativa */}
      <section className="container-page py-24 sm:py-32">
        <div className="grid gap-16 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label={project.name} className="sticky top-32 flex flex-col gap-1">
              {sections.map((section, i) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-white/[0.03] hover:text-fg"
                >
                  <span className="font-mono text-xs text-subtle group-hover:text-fg">0{i + 1}</span>
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="flex flex-col gap-24 lg:col-span-9">
            <NarrativeBlock id="desafio" index={1} title={t.caseStudy.challenge}>
              <p className="max-w-3xl text-xl leading-relaxed text-fg/80 sm:text-2xl sm:leading-relaxed">
                {l(project.challenge)}
              </p>
            </NarrativeBlock>

            <NarrativeBlock id="solucion" index={2} title={t.caseStudy.solution}>
              <p className="max-w-3xl text-lg leading-relaxed text-muted">{l(project.solution)}</p>
              <RevealGroup className="mt-8 grid gap-3 sm:grid-cols-2">
                {l(project.solutionPoints).map((point) => (
                  <RevealItem key={point}>
                    <div className="flex h-full gap-3 rounded-xl border border-line p-5">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-line-strong text-fg/70">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <span className="leading-relaxed text-fg/85">{point}</span>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
            </NarrativeBlock>

            <NarrativeBlock
              id="arquitectura"
              index={3}
              title={t.caseStudy.architecture}
              subtitle={t.caseStudy.architectureSubtitle}
            >
              <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {project.stack.map((layer, i) => (
                  <li key={layer.layer.es} className="relative">
                    <div className="h-full rounded-xl border border-line p-5">
                      <p className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-subtle">
                        {String(i + 1).padStart(2, "0")} · {l(layer.layer)}
                      </p>
                      <ul className="mt-4 flex flex-col gap-2">
                        {layer.items.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-sm text-fg/85">
                            <span className="size-1 rounded-full bg-white/40" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {i < project.stack.length - 1 ? (
                      <span
                        aria-hidden
                        className="absolute -right-3 top-1/2 z-10 hidden size-6 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-canvas text-subtle xl:flex"
                      >
                        <ArrowRight className="size-3" />
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </NarrativeBlock>

            <NarrativeBlock id="resultados" index={4} title={t.caseStudy.results}>
              <RevealGroup className="grid border-l border-t border-line sm:grid-cols-3">
                {project.results.map((result) => (
                  <RevealItem key={result.value} className="border-b border-r border-line p-8">
                    <p className="text-5xl font-light leading-none tracking-[-0.03em] text-fg">{result.value}</p>
                    <p className="mt-6 leading-snug text-muted">{l(result.label)}</p>
                  </RevealItem>
                ))}
              </RevealGroup>
            </NarrativeBlock>
          </div>
        </div>
      </section>

      {/* Siguiente proyecto */}
      {next && next.slug !== project.slug ? (
        <section className="container-page">
          <Reveal>
            <Link
              href={`/proyectos/${next.slug}`}
              className="group relative flex flex-col gap-8 overflow-hidden rounded-2xl border border-line p-8 transition-colors duration-500 hover:border-line-strong sm:p-12 lg:flex-row lg:items-center"
            >
              <div className="flex-1">
                <Eyebrow>{t.caseStudy.next}</Eyebrow>
                <p className="mt-6 font-display text-5xl text-fg sm:text-7xl">
                  {next.name}
                </p>
                <p className="mt-3 max-w-md text-muted">{l(next.title)}</p>
              </div>
              <div className="w-full overflow-hidden rounded-2xl border border-line lg:w-[42%]">
                <ProjectVisual
                  project={next}
                  className="transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.04]"
                />
              </div>
              <span
                className={cn(
                  "absolute right-8 top-8 flex size-12 items-center justify-center rounded-full border border-line-strong text-fg transition-[background-color,color,transform] duration-500 ease-out-expo group-hover:border-fg group-hover:bg-fg group-hover:text-canvas",
                )}
              >
                <ArrowUpRight className="size-5" />
              </span>
            </Link>
          </Reveal>
        </section>
      ) : null}

      <FinalCta />
    </>
  );
}
