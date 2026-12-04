"use client";

import { useI18n } from "@/i18n/provider";
import { AnimatedManta } from "@/components/brand/animated-manta";
import { ButtonLink } from "@/components/ui/button";

export function NotFoundContent() {
  const { t } = useI18n();
  return (
    <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden pb-24 pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-radial-fade absolute inset-0 opacity-60" />
        <div className="absolute left-1/2 top-1/2 size-[44rem] -translate-x-1/2 -translate-y-1/2 animate-aurora-c rounded-full bg-[radial-gradient(closest-side,rgb(99_102_241/0.2),transparent)]" />
      </div>
      <div className="container-page flex flex-col items-center text-center">
        <div className="w-56 opacity-80 sm:w-72">
          <AnimatedManta gradient strokeWidth={14} duration={2.6} className="w-full" />
        </div>
        <p className="enter-up mt-10 font-mono text-sm text-accent [--d:0.2s]">404</p>
        <h1 className="enter-up text-gradient mt-4 max-w-3xl text-4xl font-semibold sm:text-6xl [--d:0.3s]">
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
