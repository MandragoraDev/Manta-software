import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/contact/contact-form";
import { ContactHeader } from "@/components/sections/contact/contact-header";
import { ContactInfo } from "@/components/sections/contact/contact-info";

const title = "Contacto";
const description =
  "Cuéntanos tu idea y recibe una propuesta en menos de 24 horas. Escríbenos por WhatsApp, email o completa el formulario de cotización.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contacto" },
  openGraph: { title, description, url: "/contacto" },
};

export default function ContactPage() {
  return (
    <>
      <ContactHeader />
      <section className="container-page pb-24 sm:pb-32">
        <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          <ContactInfo />
          <div id="cotizar" className="enter-up scroll-mt-28 [--d:0.4s]">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
