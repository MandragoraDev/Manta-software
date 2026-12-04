import type { Metadata } from "next";
import {
  AboutHeader,
  Manifesto,
  NameMeaning,
  Principles,
  Team,
  WhyUs,
} from "@/components/sections/about/about-sections";
import { FinalCta } from "@/components/sections/shared/final-cta";

const title = "Nosotros";
const description =
  "Manta Software es un estudio de software en Cochabamba, Bolivia: ingeniería ágil, código limpio y comunicación directa para clientes de todo el mundo.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/nosotros" },
  openGraph: { title, description, url: "/nosotros" },
};

export default function AboutPage() {
  return (
    <>
      <AboutHeader />
      <Manifesto />
      <NameMeaning />
      <Principles />
      <Team />
      <WhyUs />
      <FinalCta />
    </>
  );
}
