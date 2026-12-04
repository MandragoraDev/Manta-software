import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectMockup } from "@/components/mockups/project-mockup";

/** Captura real del proyecto si existe (`cover`); si no, el mockup vectorial. */
export function ProjectVisual({
  project,
  className,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  if (project.cover) {
    return (
      <div className={cn("relative aspect-[16/10] w-full overflow-hidden", className)}>
        <Image src={project.cover} alt={project.name} fill priority={priority} sizes={sizes} className="object-cover" />
      </div>
    );
  }
  return (
    <div className={className}>
      <ProjectMockup variant={project.mockup} />
    </div>
  );
}
