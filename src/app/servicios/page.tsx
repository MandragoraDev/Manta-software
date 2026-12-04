import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/shared/final-cta";
import {
  Addons,
  ComparisonTable,
  Faq,
  Pricing,
  ServicesHeader,
} from "@/components/sections/services/services-sections";

const title = "Servicios y paquetes";
const description =
  "Landing pages, e-commerce con pagos QR, sistemas a medida y automatización con IA. Paquetes claros, entregas en semanas y código 100% tuyo.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/servicios" },
  openGraph: { title, description, url: "/servicios" },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHeader />
      <Pricing />
      <ComparisonTable />
      <Addons />
      <Faq />
      <FinalCta />
    </>
  );
}
