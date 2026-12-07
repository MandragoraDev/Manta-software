"use client";

import { siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/provider";
import { whatsappLink } from "@/lib/whatsapp";
import { AnimatedManta } from "@/components/brand/animated-manta";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";
import { WhatsAppIcon } from "@/components/ui/social-icons";

/** Bloque de cierre: sobrio, con la silueta de la manta como única ornamentación. */
export function FinalCta() {
  const { t, l } = useI18n();
  const callHref = siteConfig.calendarUrl || "/contacto";

  return (
    <section className="container-page py-28 sm:py-36">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-2xl border border-line bg-surface/50 px-6 py-20 sm:px-16 sm:py-28">
          <div aria-hidden className="absolute -bottom-24 -right-16 -z-10 w-[26rem] text-fg/[0.06] sm:w-[36rem]">
            <AnimatedManta trigger="inView" strokeWidth={4} duration={3.4} className="w-full" />
          </div>

          <div className="max-w-3xl">
            <Eyebrow>{t.finalCta.eyebrow}</Eyebrow>
            <h2 className="mt-7 text-[2.6rem] leading-[1.04] text-fg sm:text-6xl">{t.finalCta.title}</h2>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">{t.finalCta.subtitle}</p>
            <div className="mt-11 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={callHref} size="lg" arrow magnetic>
                {t.finalCta.primary}
              </ButtonLink>
              <ButtonLink
                href={whatsappLink(l(siteConfig.whatsapp.message))}
                external
                variant="whatsapp"
                size="lg"
                icon={<WhatsAppIcon className="size-4" />}
              >
                {t.finalCta.secondary}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
