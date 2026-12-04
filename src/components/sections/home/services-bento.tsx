"use client";

import { motion } from "framer-motion";
import { Bot, Check, Code2, Globe, Layers, ShoppingCart, Workflow } from "lucide-react";
import type { CSSProperties, ComponentType } from "react";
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

/* ── Mini-visuales de cada servicio ────────────────────────────────── */

function ScoreGauge({ label, delay }: { label: string; delay: number }) {
  const circumference = 2 * Math.PI * 16;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex size-16 items-center justify-center">
        <svg viewBox="0 0 40 40" className="absolute inset-0 -rotate-90">
          <circle cx="20" cy="20" r="16" fill="none" stroke="rgb(52 211 153 / 0.12)" strokeWidth="3" />
          <motion.circle
            cx="20"
            cy="20"
            r="16"
            fill="none"
            stroke="rgb(52 211 153)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.4, ease: EASE_OUT, delay }}
          />
        </svg>
        <span className="font-mono text-sm font-semibold text-success">100</span>
      </div>
      <span className="font-mono text-[0.62rem] uppercase tracking-wider text-subtle">{label}</span>
    </div>
  );
}

function WebVisual() {
  return (
    <div className="flex h-full items-center justify-center gap-6 px-6 sm:gap-10">
      <div className="hidden w-56 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-canvas/80 shadow-2xl sm:block">
        <div className="flex gap-1 border-b border-white/[0.06] px-3 py-2">
          <span className="size-1.5 rounded-full bg-white/20" />
          <span className="size-1.5 rounded-full bg-white/20" />
          <span className="size-1.5 rounded-full bg-white/20" />
        </div>
        <div className="space-y-2 p-3">
          <div className="h-2 w-2/3 rounded-full bg-gradient-to-r from-accent to-secondary" />
          <div className="h-1.5 w-full rounded-full bg-white/10" />
          <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
          <div className="mt-3 flex gap-1.5">
            <span className="h-4 w-12 rounded-full bg-accent/80" />
            <span className="h-4 w-12 rounded-full border border-white/15" />
          </div>
          <div className="grid grid-cols-3 gap-1.5 pt-2">
            <span className="h-8 rounded-md bg-white/[0.06]" />
            <span className="h-8 rounded-md bg-white/[0.06]" />
            <span className="h-8 rounded-md bg-white/[0.06]" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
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
    <div className="flex h-full items-center justify-center gap-5 px-6">
      <div className="relative w-28 shrink-0 overflow-hidden rounded-xl bg-white p-2 shadow-[0_0_40px_-6px_rgb(34_211_238/0.5)]">
        <QrCode className="aspect-square w-full" />
        <span
          aria-hidden
          className="animate-scan absolute inset-x-1 top-1 h-0.5 rounded-full bg-accent shadow-[0_0_12px_2px_rgb(34_211_238/0.8)] [--scan-distance:6.25rem]"
        />
      </div>
      <div className="flex flex-col gap-2.5">
        <span className="font-display text-2xl font-semibold text-fg">Bs 349.00</span>
        <span className="flex w-fit items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 text-xs font-medium text-success">
          <Check className="size-3.5" />
          {t.mockup.paid}
        </span>
        <span className="font-mono text-[0.68rem] text-subtle">QR · Visa · Stripe</span>
      </div>
    </div>
  );
}

function SystemsVisual() {
  const columns = [
    { tone: "bg-amber-300", cards: 2 },
    { tone: "bg-accent", cards: 3 },
    { tone: "bg-success", cards: 2 },
  ];
  return (
    <div className="grid h-full grid-cols-3 gap-3 px-6 py-6">
      {columns.map((column, c) => (
        <div key={c} className="flex flex-col gap-2 rounded-xl border border-white/[0.06] bg-canvas/50 p-2.5">
          <span className="flex items-center gap-1.5">
            <span className={cn("size-1.5 rounded-full", column.tone)} />
            <span className="h-1.5 w-10 rounded-full bg-white/15" />
          </span>
          {Array.from({ length: column.cards }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "block space-y-1.5 rounded-lg border border-white/[0.06] bg-white/[0.04] p-2",
                c === 1 && i === 0 && "animate-float border-accent/40 bg-accent/10 shadow-[0_8px_24px_-8px_rgb(34_211_238/0.5)]",
              )}
            >
              <span className="block h-1.5 w-full rounded-full bg-white/15" />
              <span className="block h-1.5 w-2/3 rounded-full bg-white/10" />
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
    <div className="flex h-full items-center justify-center gap-8 px-6">
      <div className="flex w-full max-w-sm flex-col gap-2 text-[0.8rem]">
        <span className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-[#005C4B] px-3.5 py-2 text-white/90">
          {t.mockup.aiQuestion}
        </span>
        <span className="flex max-w-[88%] items-start gap-2 rounded-2xl rounded-tl-sm bg-white/[0.07] px-3.5 py-2 text-fg/90">
          <Bot className="mt-0.5 size-4 shrink-0 text-accent" />
          {t.mockup.aiAnswer}
        </span>
        <span className="flex w-fit gap-1 rounded-full bg-white/[0.07] px-3 py-2.5">
          <span className="typing-dot size-1.5 rounded-full bg-white/70" />
          <span className="typing-dot size-1.5 rounded-full bg-white/70 [--d:0.15s]" />
          <span className="typing-dot size-1.5 rounded-full bg-white/70 [--d:0.3s]" />
        </span>
      </div>
      <div className="hidden flex-col items-center gap-2 md:flex">
        {[
          { Icon: WhatsAppIcon, tone: "text-whatsapp" },
          { Icon: Bot, tone: "text-accent" },
          { Icon: Workflow, tone: "text-secondary-soft" },
        ].map(({ Icon, tone }, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <span
              className={cn(
                "flex size-11 items-center justify-center rounded-xl border border-white/10 bg-canvas/70",
                tone,
                i === 1 && "border-accent/40 shadow-[0_0_24px_-4px_rgb(34_211_238/0.6)]",
              )}
            >
              <Icon className="size-5" />
            </span>
            {i < 2 ? <span className="h-4 w-px bg-gradient-to-b from-white/30 to-transparent" /> : null}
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

const glows: Record<ServiceId, string> = {
  web: "34 211 238",
  ecommerce: "103 232 249",
  systems: "129 140 248",
  ai: "37 211 102",
};

export function ServicesBento() {
  const { t, l } = useI18n();

  return (
    <section className="container-page py-24 sm:py-32">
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

      <RevealGroup className="mt-14 grid gap-4 lg:grid-cols-6" stagger={0.1}>
        {services.map((service) => {
          const Visual = visuals[service.id];
          const Icon = icons[service.id];
          return (
            <RevealItem key={service.id} className={layout[service.id]}>
              <SpotlightCard className="h-full" glow={glows[service.id]} innerClassName="flex flex-col">
                <div
                  className="relative h-56 overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_50%_0%,rgb(var(--glow)/0.14),transparent_70%)]"
                  style={{ "--glow": glows[service.id] } as CSSProperties}
                >
                  <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_80%)]" />
                  <div className="relative h-full">
                    <Visual />
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-4 p-7 sm:p-8">
                  <span className="flex size-11 items-center justify-center rounded-xl border border-line-strong bg-white/[0.04] text-accent">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="text-2xl font-semibold text-fg">{l(service.title)}</h3>
                  <p className="max-w-xl leading-relaxed text-muted">{l(service.description)}</p>
                  <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[0.68rem] text-muted"
                      >
                        <Code2 className="size-3 text-accent/80" />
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
