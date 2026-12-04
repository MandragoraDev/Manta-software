"use client";

import { Gauge, Infinity as InfinityIcon, Languages, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { useI18n } from "@/i18n/provider";
import { Counter } from "@/components/ui/counter";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const metricValues: { icon: ReactNode; value: ReactNode }[] = [
  { icon: <Gauge className="size-5" />, value: <Counter from={9} to={1} prefix="< " suffix="s" duration={1.8} /> },
  { icon: <Sparkles className="size-5" />, value: <Counter to={100} suffix="%" duration={2.2} /> },
  { icon: <InfinityIcon className="size-5" />, value: <Counter to={24} suffix="/7" duration={1.8} /> },
  { icon: <Languages className="size-5" />, value: "ES / EN" },
];

export function Metrics() {
  const { t } = useI18n();

  return (
    <section className="container-page py-24 sm:py-32">
      <SectionHeading align="center" eyebrow={t.metrics.eyebrow} title={t.metrics.title} className="mx-auto" />

      <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
        {t.metrics.items.map((item, i) => (
          <RevealItem key={item.label}>
            <SpotlightCard className="h-full" innerClassName="p-7 sm:p-8">
              <span className="flex size-10 items-center justify-center rounded-xl border border-line-strong bg-white/[0.04] text-accent">
                {metricValues[i]?.icon}
              </span>
              <p className="text-gradient-accent mt-8 font-display text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">
                {metricValues[i]?.value}
              </p>
              <p className="mt-4 text-lg font-semibold text-fg">{item.label}</p>
              <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
            </SpotlightCard>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
