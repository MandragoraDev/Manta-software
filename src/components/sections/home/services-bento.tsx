"use client";

import { motion } from "framer-motion";
import { Bot, Check, Globe, Layers, ShoppingCart, Workflow } from "lucide-react";
import type { ComponentType } from "react";
import { services, type ServiceId } from "@/data/services";
import { useI18n } from "@/i18n/provider";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppIcon } from "@/components/ui/social-icons";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { QrCode } from "@/components/mockups/mockup-utils";

/* ── Mini-visuales de cada servicio (monocromos) ───────────────────── */

function ScoreGauge({ label, delay }: { label: string; delay: number }) {
  const circumference = 2 * Math.PI * 16;
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="relative flex size-14 items-center justify-center">
        <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90">
          <circle cx="20" cy="20" r="16" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="1.5" />
          <motion.circle
            cx="20"
            cy="20"
            r="16"
            fill="none"
            stroke="rgb(236 234 229 / 0.8)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.8, ease: EASE_OUT, delay }}
          />
        </svg>
        <span className="font-mono text-xs text-fg">100</span>
      </div>
      <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-subtle">{label}</span>
    </div>
  );
}

function WebVisual() {
  return (
    <div className="flex h-full items-center justify-center gap-8 px-6 sm:gap-12">
      <div className="hidden w-52 shrink-0 overflow-hidden rounded-lg border border-line-strong bg-canvas sm:block">
        <div className="flex gap-1 border-b border-line px-3 py-2">
          <span className="size-1.5 rounded-full bg-white/15" />
          <span className="size-1.5 rounded-full bg-white/15" />
          <span className="size-1.5 rounded-full bg-white/15" />
        </div>
        <div className="space-y-2 p-3">
          <div className="h-2 w-2/3 rounded-full bg-white/25" />
          <div className="h-1.5 w-full rounded-full bg-white/[0.08]" />
          <div className="h-1.5 w-4/5 rounded-full bg-white/[0.08]" />
          <div className="mt-3 flex gap-1.5">
            <span className="h-4 w-12 rounded bg-white/30" />
            <span className="h-4 w-12 rounded border border-white/15" />
          </div>
          <div className="grid grid-cols-3 gap-1.5 pt-2">
            <span className="h-8 rounded bg-white/[0.05]" />
            <span className="h-8 rounded bg-white/[0.05]" />
            <span className="h-8 rounded bg-white/[0.05]" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-7 gap-y-4 sm:grid-cols-4">
        {["Perf", "A11y", "Best", "SEO"].map((label, i) => (
          <ScoreGauge key={label} label={label} delay={0.2 + i * 0.12} />
        ))}
      </div>
    </div>
  );
}

function EcommerceVisual() {
  const { t } = useI18n();
  return (
    <div className="flex h-full items-center justify-center gap-6 px-6">
      <div className="w-24 shrink-0 rounded-lg bg-[#ECEAE5] p-2">
        <QrCode className="aspect-square w-full" />
      </div>
      <div className="flex flex-col gap-2.5">
        <span className="text-2xl font-medium tracking-tight text-fg">Bs 349.00</span>
        <span className="flex w-fit items-center gap-1.5 rounded-full border border-line-strong px-2.5 py-1 text-xs text-muted">
          <Check className="size-3.5 text-success" />
          {t.mockup.paid}
        </span>
        <span className="font-mono text-[0.66rem] text-subtle">QR · Visa · Stripe</span>
      </div>
    </div>
  );
}

function SystemsVisual() {
  const columns = [
    { tone: "bg-white/25", cards: 2 },
    { tone: "bg-white/50", cards: 3 },
    { tone: "bg-success/70", cards: 2 },
  ];
  return (
    <div className="grid h-full grid-cols-3 gap-3 px-6 py-6">
      {columns.map((column, c) => (
        <div key={c} className="flex flex-col gap-2 rounded-lg border border-line bg-canvas/60 p-2.5">
          <span className="flex items-center gap-1.5">
            <span className={cn("size-1.5 rounded-full", column.tone)} />
            <span className="h-1.5 w-10 rounded-full bg-white/[0.12]" />
          </span>
          {Array.from({ length: column.cards }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "block space-y-1.5 rounded-md border border-line bg-white/[0.03] p-2",
                c === 1 && i === 0 && "border-white/15 bg-white/[0.07]",
              )}
            >
              <span className="block h-1.5 w-full rounded-full bg-white/[0.12]" />
              <span className="block h-1.5 w-2/3 rounded-full bg-white/[0.07]" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

function AiVisual() {
  const { t } = useI18n();
  return (
    <div className="flex h-full items-center justify-center gap-10 px-6">
      <div className="flex w-full max-w-sm flex-col gap-2 text-[0.8rem]">
        <span className="ml-auto max-w-[80%] rounded-lg bg-white/[0.07] px-3.5 py-2 text-fg/85">
          {t.mockup.aiQuestion}
        </span>
        <span className="flex max-w-[88%] items-start gap-2 rounded-lg border border-line px-3.5 py-2 text-fg/85">
          <Bot className="mt-0.5 size-4 shrink-0 text-subtle" />
          {t.mockup.aiAnswer}
        </span>
        <span className="flex w-fit gap-1 rounded-full border border-line px-3 py-2.5">
          <span className="typing-dot size-1 rounded-full bg-white/70" />
          <span className="typing-dot size-1 rounded-full bg-white/70 [--d:0.2s]" />
          <span className="typing-dot size-1 rounded-full bg-white/70 [--d:0.4s]" />
        </span>
      </div>
      <div className="hidden flex-col items-center gap-2 md:flex">
        {[WhatsAppIcon, Bot, Workflow].map((Icon, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <span
              className={cn(
                "flex size-10 items-center justify-center rounded-lg border bg-canvas/70 text-fg/70",
                i === 1 ? "border-white/20 text-fg" : "border-line",
              )}
            >
              <Icon className="size-4" />
            </span>
            {i < 2 ? <span className="h-4 w-px bg-line-strong" /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

const visuals: Record<ServiceId, ComponentType> = {
  web: WebVisual,
  ecommerce: EcommerceVisual,
  systems: SystemsVisual,
  ai: AiVisual,
};

const icons: Record<ServiceId, ComponentType<{ className?: string }>> = {
  web: Globe,
  ecommerce: ShoppingCart,
  systems: Layers,
  ai: Bot,
};

const layout: Record<ServiceId, string> = {
  web: "lg:col-span-4",
  ecommerce: "lg:col-span-2",
  systems: "lg:col-span-2",
  ai: "lg:col-span-4",
};

export function ServicesBento() {
  const { t, l } = useI18n();

  return (
    <section className="container-page py-28 sm:py-36">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow={t.servicesSection.eyebrow}
          title={t.servicesSection.title}
          subtitle={t.servicesSection.subtitle}
        />
        <ButtonLink href="/servicios" variant="secondary" arrow className="shrink-0 self-start lg:self-end">
          {t.servicesSection.cta}
        </ButtonLink>
      </div>

      <RevealGroup className="mt-16 grid gap-3 lg:grid-cols-6" stagger={0.1}>
        {services.map((service) => {
          const Visual = visuals[service.id];
          const Icon = icons[service.id];
          return (
            <RevealItem key={service.id} className={layout[service.id]}>
              <SpotlightCard className="h-full" innerClassName="flex flex-col">
                <div className="relative h-56 overflow-hidden border-b border-line bg-white/[0.012]">
                  <Visual />
                </div>
                <div className="flex flex-1 flex-col gap-4 p-7 sm:p-8">
                  <span className="flex size-10 items-center justify-center rounded-lg border border-line-strong text-fg/75">
                    <Icon className="size-[18px]" />
                  </span>
                  <h3 className="text-[1.35rem] text-fg">{l(service.title)}</h3>
                  <p className="max-w-xl leading-relaxed text-muted">{l(service.description)}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-3">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-line px-2.5 py-1 font-mono text-[0.66rem] text-subtle"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
