"use client";

import { Fragment, type CSSProperties } from "react";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";
import { AnimatedManta } from "@/components/brand/animated-manta";
import { ButtonLink } from "@/components/ui/button";
import { ChaosToSystem } from "./chaos-to-system";

/* ── Título: cada palabra emerge de una máscara ────────────────────── */

function KineticLine({ text, delay, quiet = false }: { text: string; delay: number; quiet?: boolean }) {
  const words = text.split(" ");
  return (
    <span className={cn("block", quiet && "text-quiet")}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="-mb-[0.18em] -mt-[0.06em] inline-block overflow-hidden pb-[0.18em] pt-[0.06em] align-bottom">
            <span className="enter-word" style={{ "--d": `${delay + i * 0.08}s` } as CSSProperties}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

/* ── Fondo: solo la silueta de la manta, casi imperceptible ────────── */

function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[44rem] bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgb(255_255_255/0.045),transparent)]" />
      <div className="absolute left-1/2 top-32 w-[min(68rem,140vw)] -translate-x-1/2 text-fg opacity-[0.05]">
        <AnimatedManta strokeWidth={2.5} duration={4} delay={0.6} className="w-full" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent to-canvas" />
    </div>
  );
}

/* ── Hero ──────────────────────────────────────────────────────────── */

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative isolate overflow-x-clip pt-44 sm:pt-56">
      <HeroBackground />

      <div className="container-page relative flex flex-col items-center text-center">
        <h1 className="max-w-[13ch] text-[clamp(3.4rem,9vw,8.25rem)] leading-[0.94] tracking-[-0.005em] text-fg sm:max-w-none">
          <KineticLine text={t.hero.titleLine1} delay={0.15} />
          <KineticLine text={t.hero.titleLine2} delay={0.4} quiet />
        </h1>

        <p className="enter-up mt-9 max-w-xl text-lg leading-relaxed text-muted [--d:0.75s]">{t.hero.subtitle}</p>

        <div className="enter-up mt-11 flex w-full flex-col items-center justify-center gap-3 [--d:0.9s] sm:w-auto sm:flex-row">
          <ButtonLink
            href="/contacto"
            size="lg"
            arrow
            magnetic
            className="w-full sm:w-auto"
            wrapperClassName="w-full sm:w-auto"
          >
            {t.hero.primaryCta}
          </ButtonLink>
          <ButtonLink href="/proyectos" size="lg" variant="secondary" className="w-full sm:w-auto">
            {t.hero.secondaryCta}
          </ButtonLink>
        </div>

        <ul className="enter-up mt-12 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[0.7rem] text-subtle [--d:1.05s]">
          {t.hero.highlights.map((item, i) => (
            <li key={item} className="flex items-center gap-5">
              {i > 0 ? <span aria-hidden className="hidden h-3 w-px bg-line-strong sm:block" /> : null}
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="container-page enter-fade relative mt-12 pb-16 [--d:1s] sm:mt-16 sm:pb-24">
        <ChaosToSystem />
      </div>
    </section>
  );
}
