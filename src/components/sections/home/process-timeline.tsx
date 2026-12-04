"use client";

import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Code2, Compass, PenTool, Rocket } from "lucide-react";
import { useRef } from "react";
import { useI18n } from "@/i18n/provider";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

const stepIcons = [Compass, PenTool, Code2, Rocket];

type Step = { title: string; duration: string; description: string; deliverables: string[] };

function TimelineStep({
  step,
  index,
  total,
  progress,
}: {
  step: Step;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Cada paso se "enciende" cuando la línea de progreso lo alcanza.
  const start = index / total;
  const lit = useTransform(progress, [start - 0.02, start + 0.12], [0, 1]);
  const contentOpacity = useTransform(lit, [0, 1], [0.35, 1]);
  const dotScale = useTransform(lit, [0, 1], [0.6, 1]);
  const Icon = stepIcons[index] ?? Rocket;

  return (
    <li className="relative pb-16 pl-16 last:pb-0 sm:pl-20">
      <div className="absolute left-0 top-0 flex size-12 items-center justify-center sm:size-14">
        <span className="absolute inset-0 rounded-2xl border border-line-strong bg-canvas" />
        <motion.span
          style={{ opacity: lit }}
          className="absolute inset-0 rounded-2xl border border-accent/60 bg-accent/10 shadow-[0_0_30px_-4px_rgb(34_211_238/0.7)]"
        />
        <motion.span style={{ scale: dotScale }} className="relative text-accent">
          <Icon className="size-5" />
        </motion.span>
      </div>

      <motion.div data-reveal="" style={{ opacity: contentOpacity }} className="pt-1">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="text-accent">{String(index + 1).padStart(2, "0")}.</span>
          <span className="rounded-full border border-line px-2.5 py-0.5 text-subtle">{step.duration}</span>
        </div>
        <h3 className="mt-3 text-2xl font-semibold text-fg sm:text-3xl">{step.title}</h3>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">{step.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {step.deliverables.map((item) => (
            <li
              key={item}
              className="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[0.7rem] text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </motion.div>
    </li>
  );
}

export function ProcessTimeline() {
  const { t } = useI18n();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 65%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const steps = t.process.steps;

  return (
    <section className="relative border-t border-line py-24 sm:py-32">
      <div className="container-page grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} subtitle={t.process.subtitle} />
          <ButtonLink href="/contacto" arrow magnetic className="mt-10">
            {t.process.cta}
          </ButtonLink>
        </div>

        <ol ref={listRef} className="relative">
          {/* Riel y línea de progreso */}
          <span aria-hidden className="absolute bottom-0 left-6 top-0 w-px bg-line sm:left-7" />
          <motion.span
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute bottom-0 left-6 top-0 w-px origin-top bg-gradient-to-b from-accent via-accent to-secondary shadow-[0_0_12px_rgb(34_211_238/0.8)] sm:left-7"
          />
          {steps.map((step, index) => (
            <TimelineStep key={step.title} step={step} index={index} total={steps.length} progress={progress} />
          ))}
        </ol>
      </div>
    </section>
  );
}
