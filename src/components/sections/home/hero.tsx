"use client";

import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Bot, Check } from "lucide-react";
import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";
import { AnimatedManta } from "@/components/brand/animated-manta";
import { DashboardMockup } from "@/components/mockups/dashboard-mockup";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/social-icons";

/* ── Título cinético ───────────────────────────────────────────────── */

const ACCENT_STOPS: [number, number, number][] = [
  [103, 232, 249],
  [34, 211, 238],
  [129, 140, 248],
  [99, 102, 241],
];

function colorAt(t: number) {
  const segment = Math.min(Math.max(t, 0), 1) * (ACCENT_STOPS.length - 1);
  const i = Math.min(Math.floor(segment), ACCENT_STOPS.length - 2);
  const f = segment - i;
  const [a, b] = [ACCENT_STOPS[i], ACCENT_STOPS[i + 1]];
  const mix = (k: number) => Math.round(a[k] + (b[k] - a[k]) * f);
  return `rgb(${mix(0)} ${mix(1)} ${mix(2)})`;
}

/** Degradado continuo repartido entre palabras (cada palabra anima por separado). */
function wordGradient(index: number, total: number) {
  return `linear-gradient(100deg, ${colorAt(index / total)}, ${colorAt((index + 1) / total)})`;
}

function KineticLine({ text, delay, accent = false }: { text: string; delay: number; accent?: boolean }) {
  const words = text.split(" ");
  return (
    <span className="block">
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="-mb-[0.2em] -mt-[0.08em] inline-block overflow-hidden pb-[0.2em] pt-[0.08em] align-bottom">
            <span
              className={cn("enter-word", accent ? "-mb-[0.12em] bg-clip-text pb-[0.12em] text-transparent" : "text-gradient")}
              style={
                {
                  "--d": `${delay + i * 0.09}s`,
                  backgroundImage: accent ? wordGradient(i, words.length) : undefined,
                } as CSSProperties
              }
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

/* ── Fondo: aura que respira y reacciona al cursor ─────────────────── */

function HeroBackground() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 30, damping: 20, mass: 1 });
  const springY = useSpring(y, { stiffness: 30, damping: 20, mass: 1 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x.set((event.clientX / window.innerWidth - 0.5) * 80);
      y.set((event.clientY / window.innerHeight - 0.5) * 50);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-grid mask-radial-fade absolute inset-0 opacity-80" />
      <motion.div
        style={{ x: springX, y: springY }}
        className="absolute left-1/2 top-[-20rem] h-[60rem] w-[84rem] -translate-x-1/2"
      >
        <div className="absolute left-[6%] top-[12%] size-[40rem] animate-aurora-a rounded-full bg-[radial-gradient(closest-side,rgb(34_211_238/0.3),transparent)]" />
        <div className="absolute right-[4%] top-[6%] size-[36rem] animate-aurora-b rounded-full bg-[radial-gradient(closest-side,rgb(99_102_241/0.34),transparent)]" />
        <div className="absolute left-[32%] top-[34%] size-[28rem] animate-aurora-c rounded-full bg-[radial-gradient(closest-side,rgb(103_232_249/0.16),transparent)]" />
      </motion.div>
      <div className="absolute left-1/2 top-28 w-[min(72rem,140vw)] -translate-x-1/2 opacity-[0.09]">
        <AnimatedManta gradient strokeWidth={3.5} duration={3.4} delay={0.5} className="w-full" />
      </div>
      <div className="noise absolute inset-0 opacity-[0.025]" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-b from-transparent to-canvas" />
    </div>
  );
}

/* ── Tarjetas flotantes alrededor del mockup ───────────────────────── */

function ScoreRing({ value }: { value: number }) {
  const circumference = 2 * Math.PI * 15;
  return (
    <span className="relative flex size-11 items-center justify-center">
      <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
        <circle cx="18" cy="18" r="15" fill="none" stroke="rgb(52 211 153 / 0.15)" strokeWidth="3" />
        <motion.circle
          cx="18"
          cy="18"
          r="15"
          fill="none"
          stroke="rgb(52 211 153)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: circumference * (1 - value / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 1.2 }}
        />
      </svg>
      <span className="font-mono text-xs font-semibold text-success">{value}</span>
    </span>
  );
}

function useFloatingCards() {
  const { t } = useI18n();
  return {
    chat: (
      <div className="w-72 rounded-2xl border border-line-strong bg-surface/90 p-4 backdrop-blur-xl shadow-[0_30px_70px_-20px_rgb(0_0_0/0.85)]">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 text-canvas">
            <Bot className="size-4" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-fg">{t.mockup.agentName}</p>
            <p className="flex items-center gap-1 text-xs text-success">
              <span className="size-1.5 rounded-full bg-success" />
              {t.mockup.online}
            </p>
          </div>
          <WhatsAppIcon className="ml-auto size-4 text-whatsapp" />
        </div>
        <p className="ml-8 mt-3 rounded-xl rounded-tr-sm bg-white/[0.07] px-3 py-2 text-xs leading-relaxed text-fg/90">
          {t.mockup.aiQuestion}
        </p>
        <p className="mr-4 mt-2 rounded-xl rounded-tl-sm bg-accent/15 px-3 py-2 text-xs leading-relaxed text-fg">
          {t.mockup.aiAnswer}
        </p>
      </div>
    ),
    deploy: (
      <div className="flex items-center gap-3 rounded-2xl border border-line-strong bg-surface/90 p-3.5 pr-5 backdrop-blur-xl shadow-[0_30px_70px_-20px_rgb(0_0_0/0.85)]">
        <span className="flex size-9 items-center justify-center rounded-xl bg-success/15 text-success">
          <Check className="size-5" />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-fg">{t.mockup.deployTitle}</p>
          <p className="mt-0.5 font-mono text-[0.68rem] text-muted">{t.mockup.deployBody}</p>
        </div>
      </div>
    ),
    perf: (
      <div className="flex items-center gap-3 rounded-2xl border border-line-strong bg-surface/90 p-3 pr-5 backdrop-blur-xl shadow-[0_30px_70px_-20px_rgb(0_0_0/0.85)]">
        <ScoreRing value={100} />
        <div className="leading-tight">
          <p className="font-mono text-[0.68rem] text-muted">Lighthouse</p>
          <p className="text-sm font-semibold text-fg">{t.mockup.perfLabel}</p>
        </div>
      </div>
    ),
  };
}

/* ── Visual: dashboard con perspectiva + parallax ──────────────────── */

function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const cards = useFloatingCards();

  const { scrollYProgress: entry } = useScroll({ target: ref, offset: ["start end", "start 0.2"] });
  const rotateX = useTransform(entry, [0, 1], [22, 0]);
  const scale = useTransform(entry, [0, 1], [0.92, 1]);

  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const floatA = useTransform(pass, [0, 1], [80, -90]);
  const floatB = useTransform(pass, [0, 1], [120, -40]);
  const floatC = useTransform(pass, [0, 1], [30, -140]);

  return (
    <div className="container-page enter-fade relative mt-16 pb-12 [--d:1s] sm:mt-20 sm:pb-24">
      <motion.div
        ref={ref}
        style={{ rotateX, scale, transformPerspective: 1800, transformOrigin: "50% 0%" }}
        className="relative mx-auto max-w-6xl will-change-transform"
      >
        <div
          aria-hidden
          className="absolute -inset-x-8 -top-16 bottom-1/3 -z-10 rounded-[4rem] bg-[radial-gradient(ellipse_at_top,rgb(34_211_238/0.22),transparent_65%)]"
        />
        <div className="rounded-[1.35rem] border border-white/10 bg-white/[0.03] p-1.5 shadow-[0_50px_140px_-30px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.08)] sm:p-2">
          <DashboardMockup />
        </div>

        <div aria-hidden className="hidden lg:block">
          <motion.div style={{ y: floatA }} className="absolute -left-10 bottom-[18%] xl:-left-20">
            <div className="animate-float">{cards.chat}</div>
          </motion.div>
          <motion.div style={{ y: floatB }} className="absolute -right-8 top-[14%] xl:-right-16">
            <div className="animate-float [--d:-2s]">{cards.deploy}</div>
          </motion.div>
          <motion.div style={{ y: floatC }} className="absolute -right-4 bottom-[8%] xl:-right-12">
            <div className="animate-float [--d:-4s]">{cards.perf}</div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Hero ──────────────────────────────────────────────────────────── */

export function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative isolate overflow-hidden pt-36 sm:pt-44">
      <HeroBackground />

      <div className="container-page relative flex flex-col items-center text-center">
        <span className="enter-up inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] px-4 py-1.5 font-mono text-xs text-muted backdrop-blur-md [--d:0.05s]">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-success/70" />
            <span className="relative size-2 rounded-full bg-success" />
          </span>
          {t.hero.badge}
        </span>

        <h1 className="mt-8 max-w-[14ch] text-[clamp(3rem,8.6vw,7.75rem)] font-semibold leading-[0.95] tracking-[-0.045em] sm:max-w-none">
          <KineticLine text={t.hero.titleLine1} delay={0.15} />
          <KineticLine text={t.hero.titleLine2} delay={0.38} accent />
        </h1>

        <p className="enter-up mt-8 max-w-2xl text-lg leading-relaxed text-muted [--d:0.7s] sm:text-xl">
          {t.hero.subtitle}
        </p>

        <div className="enter-up mt-10 flex w-full flex-col items-center justify-center gap-3 [--d:0.85s] sm:w-auto sm:flex-row">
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

        <ul className="enter-up mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-xs text-subtle [--d:1s]">
          {t.hero.highlights.map((item) => (
            <li key={item} className="flex items-center gap-1.5">
              <Check className="size-3.5 text-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <HeroVisual />
    </section>
  );
}
