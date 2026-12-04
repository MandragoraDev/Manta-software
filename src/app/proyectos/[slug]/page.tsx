import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProject, projects } from "@/data/projects";
import { CaseStudy } from "@/components/sections/projects/case-study";
import { CaseStudySkeleton } from "@/components/sections/projects/case-study-skeleton";

type Params = PageProps<"/proyectos/[slug]">["params"];

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/proyectos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { robots: { index: false } };

  const title = `${project.name} — ${project.title.es}`;
  const description = project.summary.es;
  return {
    title,
    description,
    alternates: { canonical: `/proyectos/${project.slug}` },
    openGraph: { title, description, url: `/proyectos/${project.slug}`, type: "article" },
  };
}

/**
 * `params` se lee dentro de <Suspense> para que la navegación sea instantánea:
 * todos los enlaces a /proyectos/[slug] comparten el mismo App Shell (el
 * skeleton) y el contenido del caso se transmite al instante. En visitas
 * directas el HTML ya viene completo (las rutas se prerenderizan en build).
 */
export default function ProjectPage({ params }: PageProps<"/proyectos/[slug]">) {
  return (
    <Suspense fallback={<CaseStudySkeleton />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: { params: Params }) {
  const { slug } = await params;
  if (!getProject(slug)) notFound();
  return <CaseStudy slug={slug} />;
}
