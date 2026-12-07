"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { situations } from "@/data/situations";
import { useI18n } from "@/i18n/provider";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

/** Problemas concretos que el visitante reconoce, cada uno enlazado a su caso. */
export function Situations() {
  const { t, l } = useI18n();

  return (
    <section className="container-page border-t border-line py-28 sm:py-36">
      <SectionHeading eyebrow={t.situations.eyebrow} title={t.situations.title} subtitle={t.situations.subtitle} />

      <RevealGroup className="mt-16 border-t border-line" stagger={0.08}>
        {situations.map((situation, i) => (
          <RevealItem key={situation.slug}>
            <Link
              href={`/proyectos/${situation.slug}`}
              className="group grid gap-5 border-b border-line py-9 sm:grid-cols-[3rem_1.15fr_1fr_auto] sm:items-baseline sm:gap-10 sm:py-11"
            >
              <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
              <p className="font-display text-[1.7rem] leading-[1.15] text-fg/85 transition-colors duration-500 group-hover:text-fg sm:text-[2.05rem]">
                {l(situation.problem)}
              </p>
              <p className="flex gap-3 leading-relaxed text-muted transition-colors duration-500 group-hover:text-fg/80">
                <ArrowRight className="mt-1 size-4 shrink-0 text-subtle transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
                {l(situation.solution)}
              </p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-subtle transition-colors duration-500 group-hover:text-fg">
                {t.situations.cta}
                <ArrowUpRight className="size-3.5" />
              </span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
