"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  Check,
  ChevronDown,
  Clock,
  Cloud,
  CreditCard,
  Gauge,
  KeyRound,
  LifeBuoy,
  Minus,
  Palette,
  Rocket,
  Store,
  Wrench,
  Zap,
} from "lucide-react";
import { useState, type ComponentType, type ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { faq } from "@/data/faq";
import { addons, comparison, plans, type AddonId, type ComparisonValue, type Plan, type PlanId } from "@/data/plans";
import { useI18n } from "@/i18n/provider";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { PageHeader } from "@/components/sections/shared/page-header";

/* ── Cabecera ──────────────────────────────────────────────────────── */

const perkIcons = [Zap, CreditCard, KeyRound, LifeBuoy];

export function ServicesHeader() {
  const { t } = useI18n();
  return (
    <PageHeader
      eyebrow={t.servicesPage.eyebrow}
      title={t.servicesPage.title}
      accent={t.servicesPage.titleAccent}
      subtitle={t.servicesPage.subtitle}
    >
      <ul className="flex flex-wrap gap-3">
        {t.servicesPage.perks.map((perk, i) => {
          const Icon = perkIcons[i] ?? Check;
          return (
            <li
              key={perk}
              className="flex items-center gap-2.5 rounded-full border border-line px-4 py-2 text-sm text-fg/80"
            >
              <Icon className="size-4 text-subtle" />
              {perk}
            </li>
          );
        })}
      </ul>
    </PageHeader>
  );
}

/* ── Paquetes ──────────────────────────────────────────────────────── */

const planIcons: Record<PlanId, ComponentType<{ className?: string }>> = {
  starter: Rocket,
  growth: Store,
  scale: Bot,
};

/** Plan recomendado: mismo lenguaje, con un borde y un fondo apenas más presentes. */
function FeaturedFrame({ children }: { children: ReactNode }) {
  return <div className="h-full rounded-2xl border border-white/20 bg-surface-raised">{children}</div>;
}

function PlanCard({ plan }: { plan: Plan }) {
  const { t, l } = useI18n();
  const Icon = planIcons[plan.id];
  const { showRanges, ranges } = siteConfig.pricing;

  const body = (
    <div className="flex h-full flex-col p-7 sm:p-9">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg border border-line-strong text-fg/75">
            <Icon className="size-[18px]" />
          </span>
          <span className="font-display text-[2rem] leading-none text-fg">{plan.name}</span>
        </span>
        {plan.highlighted ? (
          <span className="rounded-full border border-white/20 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-fg/80">
            {t.servicesPage.popular}
          </span>
        ) : null}
      </div>

      <p className="mt-7 font-medium text-fg">{l(plan.tagline)}</p>
      <p className="mt-2 leading-relaxed text-muted">{l(plan.description)}</p>

      {showRanges ? (
        <div className="mt-8">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-subtle">{t.servicesPage.referential}</p>
          <p className="mt-2 font-display text-[2.1rem] leading-none text-fg">{l(ranges[plan.id])}</p>
        </div>
      ) : null}

      <ButtonLink
        href={`/contacto?plan=${plan.id}`}
        variant={plan.highlighted ? "primary" : "secondary"}
        arrow
        className="mt-8 w-full"
      >
        {t.servicesPage.quote}
      </ButtonLink>

      <div className="my-8 h-px bg-line" />

      <ul className="flex flex-col gap-3.5">
        {l(plan.features).map((feature) => (
          <li key={feature} className="flex gap-3 text-[0.94rem] leading-snug text-fg/85">
            <Check className="mt-0.5 size-4 shrink-0 text-fg/45" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-8">
        <p className="flex items-center gap-3 border-t border-line pt-5 font-mono text-xs text-subtle">
          <Clock className="size-4 shrink-0" />
          <span className="flex flex-col gap-0.5">
            {t.servicesPage.deliveryLabel}
            <span className="text-fg/85">{l(plan.delivery)}</span>
          </span>
        </p>
      </div>
    </div>
  );

  return plan.highlighted ? (
    <FeaturedFrame>{body}</FeaturedFrame>
  ) : (
    <SpotlightCard className="h-full">{body}</SpotlightCard>
  );
}

export function Pricing() {
  const { t } = useI18n();
  return (
    <section id="paquetes" className="container-page scroll-mt-28 py-20 sm:py-28">
      <SectionHeading
        eyebrow={t.servicesPage.plansEyebrow}
        title={t.servicesPage.plansTitle}
        subtitle={t.servicesPage.plansSubtitle}
      />
      <RevealGroup className="mt-16 grid gap-3 lg:grid-cols-3" stagger={0.12}>
        {plans.map((plan) => (
          <RevealItem key={plan.id}>
            <PlanCard plan={plan} />
          </RevealItem>
        ))}
      </RevealGroup>
      {siteConfig.pricing.showRanges ? (
        <p className="mt-8 font-mono text-xs text-subtle">* {t.servicesPage.pricingNote}</p>
      ) : null}
    </section>
  );
}

/* ── Tabla comparativa ─────────────────────────────────────────────── */

const COLLAPSED_ROWS = 6;

function Cell({ value }: { value: ComparisonValue }) {
  const { t, l } = useI18n();
  if (value === true) {
    return (
      <span className="inline-flex size-6 items-center justify-center text-fg/80">
        <Check className="size-3.5" strokeWidth={3} aria-hidden />
        <span className="sr-only">{t.servicesPage.included}</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex text-subtle/60">
        <Minus className="size-4" aria-hidden />
        <span className="sr-only">{t.servicesPage.notIncluded}</span>
      </span>
    );
  }
  return <span className="font-mono text-xs text-fg/85">{l(value)}</span>;
}

export function ComparisonTable() {
  const { t, l } = useI18n();
  const [expanded, setExpanded] = useState(false);
  const rows = expanded ? comparison : comparison.slice(0, COLLAPSED_ROWS);

  return (
    <section className="container-page py-20 sm:py-28">
      <SectionHeading eyebrow={t.servicesPage.comparisonEyebrow} title={t.servicesPage.comparisonTitle} />
      <Reveal className="mt-14 overflow-hidden rounded-2xl border border-line">
        <div className="overflow-x-auto" data-lenis-prevent-horizontal>
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="px-6 py-5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-subtle">
                  {t.servicesPage.feature}
                </th>
                {plans.map((plan) => (
                  <th
                    key={plan.id}
                    scope="col"
                    className={cn(
                      "px-6 py-5 text-center font-display text-2xl font-normal",
                      plan.highlighted ? "bg-white/[0.03] text-fg" : "text-fg/80",
                    )}
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {rows.map((row) => (
                  <motion.tr
                    key={row.label.es}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                    className="border-b border-line/70 last:border-b-0"
                  >
                    <th scope="row" className="px-6 py-4 text-sm font-medium text-fg/85">
                      {l(row.label)}
                    </th>
                    {row.values.map((value, j) => (
                      <td key={j} className={cn("px-6 py-4 text-center", plans[j]?.highlighted && "bg-white/[0.025]")}>
                        <Cell value={value} />
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="flex w-full items-center justify-center gap-2 border-t border-line py-4 text-sm font-medium text-muted transition-colors hover:bg-white/[0.02] hover:text-fg"
        >
          {expanded ? t.servicesPage.showLess : t.servicesPage.showMore}
          <ChevronDown className={cn("size-4 transition-transform duration-500 ease-out-expo", expanded && "rotate-180")} />
        </button>
      </Reveal>
    </section>
  );
}

/* ── Add-ons ───────────────────────────────────────────────────────── */

const addonIcons: Record<AddonId, ComponentType<{ className?: string }>> = {
  maintenance: Wrench,
  hosting: Cloud,
  branding: Palette,
  audit: Gauge,
};

export function Addons() {
  const { t, l } = useI18n();
  return (
    <section className="container-page py-20 sm:py-28">
      <SectionHeading
        eyebrow={t.servicesPage.addonsEyebrow}
        title={t.servicesPage.addonsTitle}
        subtitle={t.servicesPage.addonsSubtitle}
      />
      <RevealGroup className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
        {addons.map((addon) => {
          const Icon = addonIcons[addon.id];
          return (
            <RevealItem key={addon.id}>
              <SpotlightCard className="h-full" innerClassName="p-7">
                <span className="flex size-10 items-center justify-center rounded-lg border border-line-strong text-fg/75">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-7 text-lg text-fg">{l(addon.title)}</h3>
                <p className="mt-2 leading-relaxed text-muted">{l(addon.description)}</p>
              </SpotlightCard>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}

/* ── FAQ ───────────────────────────────────────────────────────────── */

export function Faq() {
  const { t, l } = useI18n();
  const items = faq.map((item) => ({ question: l(item.question), answer: l(item.answer) }));

  return (
    <section className="container-page py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow={t.servicesPage.faqEyebrow} title={t.servicesPage.faqTitle} />
          <Reveal delay={0.1} className="mt-8">
            <p className="text-muted">
              {t.servicesPage.faqCta}{" "}
              <a
                href={whatsappLink(l(siteConfig.whatsapp.message))}
                target="_blank"
                rel="noopener noreferrer"
                className="text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-fg"
              >
                {t.servicesPage.faqCtaLink} →
              </a>
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
