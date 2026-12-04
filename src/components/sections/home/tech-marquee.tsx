"use client";

import { techStack } from "@/data/tech";
import { useI18n } from "@/i18n/provider";
import { Marquee } from "@/components/ui/marquee";

export function TechMarquee() {
  const { t } = useI18n();
  return (
    <section aria-label={t.stack.label} className="relative border-y border-line bg-canvas-raised/40 py-12">
      <p className="mb-8 text-center font-mono text-[0.7rem] uppercase tracking-[0.22em] text-subtle">{t.stack.label}</p>
      <Marquee duration={50} gapClassName="gap-14 pr-14">
        {techStack.map((tech) => (
          <span
            key={tech}
            className="flex items-center gap-3.5 whitespace-nowrap font-display text-2xl font-medium tracking-[-0.02em] text-fg/40 transition-colors duration-300 hover:text-fg sm:text-[1.7rem]"
          >
            <span aria-hidden className="size-1.5 rotate-45 bg-accent/70" />
            {tech}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
