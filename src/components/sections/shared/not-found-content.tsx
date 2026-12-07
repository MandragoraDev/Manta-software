"use client";

import { useI18n } from "@/i18n/provider";
import { AnimatedManta } from "@/components/brand/animated-manta";
import { ButtonLink } from "@/components/ui/button";

export function NotFoundContent() {
  const { t } = useI18n();
  return (
    <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden pb-24 pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(ellipse_55%_60%_at_50%_0%,rgb(255_255_255/0.04),transparent)]" />
      </div>
      <div className="container-page flex flex-col items-center text-center">
        <div className="w-52 text-fg/40 sm:w-64">
          <AnimatedManta strokeWidth={8} duration={3} className="w-full" />
        </div>
        <p className="enter-up mt-10 font-mono text-xs tracking-[0.2em] text-subtle [--d:0.2s]">404</p>
        <h1 className="enter-up mt-5 max-w-3xl text-5xl leading-[1.02] text-fg sm:text-7xl [--d:0.3s]">
          {t.notFound.title}
        </h1>
        <p className="enter-up mt-6 max-w-lg text-lg text-muted [--d:0.4s]">{t.notFound.body}</p>
        <div className="enter-up mt-10 flex flex-col gap-3 [--d:0.5s] sm:flex-row">
          <ButtonLink href="/" arrow>
            {t.notFound.home}
          </ButtonLink>
          <ButtonLink href="/contacto" variant="secondary">
            {t.notFound.contact}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
