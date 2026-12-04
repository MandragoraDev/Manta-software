"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Check, Code2, Crosshair, Gauge, MessagesSquare, TrendingUp, Waves, X, Zap } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { siteConfig, type TeamMember } from "@/config/site";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";
import { AnimatedManta } from "@/components/brand/animated-manta";
import { MantaMark } from "@/components/brand/manta-mark";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Eyebrow, SectionHeading } from "@/components/ui/section-heading";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { PageHeader } from "@/components/sections/shared/page-header";

/* ── Cabecera con la manta dibujándose ─────────────────────────────── */

export function AboutHeader() {
  const { t } = useI18n();
  return (
    <PageHeader
      eyebrow={t.aboutPage.eyebrow}
      title={t.aboutPage.title}
      subtitle={t.aboutPage.subtitle}
      aside={
        <div className="relative mx-auto w-full max-w-md">
          <div
            aria-hidden
            className="absolute inset-[10%] rounded-full bg-[radial-gradient(closest-side,rgb(34_211_238/0.22),transparent)]"
          />
          <AnimatedManta
            gradient
            strokeWidth={16}
            duration={3}
            delay={0.4}
            className="relative w-full"
          />
        </div>
      }
    />
  );
}

/* ── Manifiesto: las palabras se iluminan con el scroll ────────────── */

function ScrollWord({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span data-reveal="" style={{ opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}

export function Manifesto() {
  const { t } = useI18n();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = t.aboutPage.manifesto.split(" ");

  return (
    <section className="container-page py-24 sm:py-36">
      <Eyebrow>{t.aboutPage.manifestoEyebrow}</Eyebrow>
      <p
        ref={ref}
        className="mt-10 max-w-5xl font-display text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium leading-[1.18] tracking-[-0.03em] text-fg"
      >
        {words.map((word, i) => (
          <ScrollWord key={`${word}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {word}
          </ScrollWord>
        ))}
      </p>
    </section>
  );
}

/* ── Por qué "Manta" ───────────────────────────────────────────────── */

const traitIcons = [Zap, Waves, Crosshair];

export function NameMeaning() {
  const { t } = useI18n();
  return (
    <section className="relative border-y border-line bg-canvas-raised/40 py-24 sm:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-20">
        <SectionHeading eyebrow={t.aboutPage.nameEyebrow} title={t.aboutPage.nameTitle} subtitle={t.aboutPage.nameBody} />
        <RevealGroup className="flex flex-col gap-4" stagger={0.1}>
          {t.aboutPage.traits.map((trait, i) => {
            const Icon = traitIcons[i] ?? Zap;
            return (
              <RevealItem key={trait.title}>
                <SpotlightCard innerClassName="flex items-start gap-5 p-6 sm:p-7">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-accent">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-fg">{trait.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted">{trait.description}</p>
                  </div>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}

/* ── Principios de ingeniería ──────────────────────────────────────── */

const principleIcons = [Code2, Gauge, MessagesSquare, TrendingUp];

export function Principles() {
  const { t } = useI18n();
  return (
    <section className="container-page py-24 sm:py-32">
      <SectionHeading eyebrow={t.aboutPage.principlesEyebrow} title={t.aboutPage.principlesTitle} />
      <RevealGroup className="mt-14 grid gap-4 sm:grid-cols-2" stagger={0.1}>
        {t.aboutPage.principles.map((principle, i) => {
          const Icon = principleIcons[i] ?? Code2;
          return (
            <RevealItem key={principle.title}>
              <SpotlightCard className="h-full" innerClassName="p-8 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl border border-line-strong bg-white/[0.04] text-accent">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-sm text-subtle">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-10 text-2xl font-semibold text-fg sm:text-3xl">{principle.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted">{principle.description}</p>
              </SpotlightCard>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}

/* ── Equipo ────────────────────────────────────────────────────────── */

function Avatar({ member }: { member: TeamMember }) {
  if (member.photo) {
    return (
      <Image
        src={member.photo}
        alt={member.name}
        fill
        sizes="(min-width: 768px) 40vw, 100vw"
        className="object-cover"
      />
    );
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_30%_20%,rgb(34_211_238/0.3),transparent_60%),radial-gradient(ellipse_at_80%_90%,rgb(99_102_241/0.35),transparent_60%)]">
      <div className="bg-grid absolute inset-0 opacity-40" />
      <MantaMark strokeWidth={18} className="relative w-1/2 text-accent/80 drop-shadow-[0_0_20px_rgb(34_211_238/0.5)]" />
    </div>
  );
}

export function Team() {
  const { t, l } = useI18n();
  // El fundador (`featured`) siempre va primero, en la tarjeta grande.
  const members = [...siteConfig.team].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  return (
    <section className="relative py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-[36rem] bg-[radial-gradient(ellipse_at_center,rgb(34_211_238/0.08),transparent_65%)]"
      />
      <div className="container-page">
        <SectionHeading eyebrow={t.aboutPage.teamEyebrow} title={t.aboutPage.teamTitle} subtitle={t.aboutPage.teamSubtitle} />
        <RevealGroup className="mt-14 grid gap-4 lg:grid-cols-5" stagger={0.12}>
          {members.map((member, i) => {
            const featured = Boolean(member.featured);
            return (
              <RevealItem key={`${member.name}-${i}`} className={featured ? "lg:col-span-3" : "lg:col-span-2"}>
                <SpotlightCard
                  className={cn("h-full", featured && "bg-accent/30")}
                  innerClassName={cn("flex flex-col sm:flex-row", !featured && "lg:flex-col")}
                >
                  <div
                    className={cn(
                      "relative aspect-[4/3] w-full shrink-0 overflow-hidden border-b border-line sm:aspect-auto sm:border-b-0 sm:border-r",
                      featured ? "sm:w-[45%]" : "sm:w-[42%] lg:aspect-[16/10] lg:w-full lg:border-b lg:border-r-0",
                    )}
                  >
                    <Avatar member={member} />
                  </div>
                  <div className={cn("flex flex-1 flex-col gap-3", featured ? "p-8 sm:p-10" : "p-7 sm:p-8")}>
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent">{l(member.role)}</p>
                    <h3 className={cn("font-semibold text-fg", featured ? "text-3xl sm:text-4xl" : "text-2xl")}>
                      {member.name}
                    </h3>
                    <p className={cn("leading-relaxed text-muted", featured && "text-lg")}>{l(member.bio)}</p>
                    <div className="mt-auto flex gap-2 pt-4">
                      {member.links.linkedin ? (
                        <a
                          href={member.links.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`LinkedIn — ${member.name}`}
                          className="flex size-10 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
                        >
                          <LinkedInIcon className="size-4" />
                        </a>
                      ) : null}
                      {member.links.github ? (
                        <a
                          href={member.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub — ${member.name}`}
                          className="flex size-10 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
                        >
                          <GitHubIcon className="size-4" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}

/* ── Por qué elegirnos ─────────────────────────────────────────────── */

export function WhyUs() {
  const { t } = useI18n();
  const headers = t.aboutPage.compareHeaders;
  return (
    <section className="container-page py-24 sm:py-32">
      <SectionHeading eyebrow={t.aboutPage.compareEyebrow} title={t.aboutPage.compareTitle} />
      <Reveal className="mt-14 overflow-hidden rounded-3xl border border-line bg-surface/40">
        <div className="hidden grid-cols-[1fr_1.2fr_1.2fr] border-b border-line md:grid">
          <span className="px-7 py-5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-subtle">{headers.aspect}</span>
          <span className="px-7 py-5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-subtle">
            {headers.traditional}
          </span>
          <span className="flex items-center gap-2 bg-accent/[0.06] px-7 py-5 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent">
            <MantaMark strokeWidth={70} className="h-3.5 w-auto" />
            {headers.manta}
          </span>
        </div>
        <ul>
          {t.aboutPage.compareRows.map((row) => (
            <li
              key={row.aspect}
              className="grid border-b border-line/70 last:border-b-0 md:grid-cols-[1fr_1.2fr_1.2fr]"
            >
              <span className="px-7 pb-2 pt-6 font-semibold text-fg md:py-5">{row.aspect}</span>
              <span className="flex items-start gap-3 px-7 py-2 text-muted md:py-5">
                <X className="mt-0.5 size-4 shrink-0 text-danger/70" aria-hidden />
                <span>
                  <span className="sr-only">{headers.traditional}: </span>
                  {row.traditional}
                </span>
              </span>
              <span
                className={cn(
                  "flex items-start gap-3 px-7 pb-6 pt-2 text-fg md:bg-accent/[0.04] md:py-5",
                )}
              >
                <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                <span>
                  <span className="sr-only">{headers.manta}: </span>
                  {row.manta}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
