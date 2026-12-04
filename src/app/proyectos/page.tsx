import type { Metadata } from "next";
import { ProjectsExplorer, ProjectsHeader } from "@/components/sections/projects/projects-explorer";
import { FinalCta } from "@/components/sections/shared/final-cta";

const title = "Proyectos";
const description =
  "Casos de estudio de Manta Software: e-commerce con pagos QR, agentes de WhatsApp con IA, apps móviles y dashboards empresariales.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/proyectos" },
  openGraph: { title, description, url: "/proyectos" },
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHeader />
      <ProjectsExplorer />
      <FinalCta />
    </>
  );
}
