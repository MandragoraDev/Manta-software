"use client";

import { CalendarDays } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/provider";
import { whatsappLink } from "@/lib/whatsapp";
import { AnimatedManta } from "@/components/brand/animated-manta";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { WhatsAppIcon } from "@/components/ui/social-icons";

/** Bloque de cierre de alto contraste: agendar llamada o escribir por WhatsApp. */
export function FinalCta() {
  const { t, l } = useI18n();
  const callHref = siteConfig.calendarUrl || "/contacto";

  return (
    <section className="container-page py-24 sm:py-32">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-accent px-6 py-20 text-center sm:px-16 sm:py-28">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_10%_0%,#cffafe_0%,transparent_45%),radial-gradient(ellipse_at_100%_100%,#818cf8_0%,transparent_55%)]"
          />
          <div
            aria-hidden
            className="absolute -bottom-28 -right-24 -z-10 w-[30rem] text-canvas/[0.13] sm:w-[40rem]"
          >
            <AnimatedManta trigger="inView" strokeWidth={9} duration={3} className="w-full" />
          </div>

          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-canvas/70">{t.finalCta.eyebrow}</p>
          <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-[1.02] text-canvas sm:text-6xl">
            {t.finalCta.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-canvas/75">{t.finalCta.subtitle}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink
              href={callHref}
              variant="dark"
              size="lg"
              magnetic
              icon={<CalendarDays className="size-4" />}
            >
              {t.finalCta.primary}
            </ButtonLink>
            <ButtonLink
              href={whatsappLink(l(siteConfig.whatsapp.message))}
              external
              variant="onAccent"
              size="lg"
              icon={<WhatsAppIcon className="size-4" />}
            >
              {t.finalCta.secondary}
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
