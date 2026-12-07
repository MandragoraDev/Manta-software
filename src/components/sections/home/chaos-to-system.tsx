"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "framer-motion";
import { FileSpreadsheet, Globe, Play, Store } from "lucide-react";
import { useRef, type ReactNode } from "react";
import type { Localized } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/social-icons";

/**
 * "Del caos al sistema": piezas sueltas (mensajes, notas, planillas…) que al
 * hacer scroll vuelan a su lugar y se convierten en filas de un panel limpio.
 *
 * El panel final es HTML real; el desorden es solo un desplazamiento
 * (--dx/--dy/--r) que se anula cuando --t llega a 1. Ver `.assemble` en
 * globals.css. Sin JavaScript (o con movimiento reducido) se ve ordenado.
 */

type Status = "paid" | "pending" | "shipped" | "onTheWay";
type Channel = "whatsapp" | "instagram" | "web" | "store";
type FragmentKind = "whatsapp" | "note" | "sheet" | "instagram" | "voice";

type Row = {
  id: string;
  name: string;
  channel: Channel;
  total: Localized;
  status: Status;
  fragment: FragmentKind;
  /** Desorden inicial: móvil primero, `sm:` para desktop (unidades del escenario). */
  scatter: string;
};

const rows: Row[] = [
  {
    id: "#2041",
    name: "Ana Pérez",
    channel: "whatsapp",
    total: { es: "Bs 378", en: "Bs 378" },
    status: "paid",
    fragment: "whatsapp",
    scatter: "[--dx:-2cqw] [--dy:-27cqh] [--r:-5deg] sm:[--dx:-10cqw] sm:[--dy:-25cqh] sm:[--r:-6deg]",
  },
  {
    id: "#2040",
    name: "Luis Rojas",
    channel: "store",
    total: { es: "Bs 1.240", en: "Bs 1,240" },
    status: "pending",
    fragment: "note",
    scatter: "[--dx:46cqw] [--dy:-28cqh] [--r:6deg] sm:[--dx:58cqw] sm:[--dy:-32cqh] sm:[--r:7deg]",
  },
  {
    id: "#2039",
    name: "Sofía Mendoza",
    channel: "web",
    total: { es: "Bs 560", en: "Bs 560" },
    status: "shipped",
    fragment: "sheet",
    scatter: "[--dx:-3cqw] [--dy:33cqh] [--r:-3deg] sm:[--dx:-11cqw] sm:[--dy:12cqh] sm:[--r:-3deg]",
  },
  {
    id: "#2038",
    name: "Diego Torres",
    channel: "instagram",
    total: { es: "Bs 215", en: "Bs 215" },
    status: "paid",
    fragment: "instagram",
    scatter: "[--dx:30cqw] [--dy:27cqh] [--r:4deg] sm:[--dx:56cqw] sm:[--dy:9cqh] sm:[--r:5deg]",
  },
  {
    id: "#2037",
    name: "Carla Vargas",
    channel: "whatsapp",
    total: { es: "Bs 890", en: "Bs 890" },
    status: "onTheWay",
    fragment: "voice",
    scatter: "[--dx:34cqw] [--dy:-24cqh] [--r:-4deg] sm:[--dx:22cqw] sm:[--dy:18cqh] sm:[--r:-4deg]",
  },
];

const ROW_GRID = "grid-cols-[3.5rem_1fr_auto] sm:grid-cols-[4.5rem_1.35fr_1fr_0.75fr_1fr]";

/* ── Piezas del "caos" ──────────────────────────────────────────────── */

const WAVE = [5, 9, 14, 8, 12, 18, 10, 6, 13, 16, 9, 5, 11, 7];

function Fragment({ kind }: { kind: FragmentKind }) {
  const { t } = useI18n();
  const shadow = "shadow-[0_24px_50px_-20px_rgb(0_0_0/0.9)]";

  switch (kind) {
    case "whatsapp":
      return (
        <div
          className={cn(
            "w-[min(15rem,58cqw)] rounded-2xl rounded-tl-sm border border-whatsapp/20 bg-[#16201b] px-3.5 py-2.5 text-[0.8rem] leading-snug text-fg/90",
            shadow,
          )}
        >
          <p className="mb-1 flex items-center gap-1.5 font-mono text-[0.58rem] uppercase tracking-wider text-whatsapp/80">
            <WhatsAppIcon className="size-3" /> WhatsApp
          </p>
          {t.chaos.whatsapp}
          <span className="ml-2 font-mono text-[0.58rem] text-white/35">10:24</span>
        </div>
      );
    case "note":
      return (
        <div
          className={cn(
            "w-[min(11rem,44cqw)] rounded-sm bg-[#e6e1d3] px-3.5 py-3 font-display text-[1.05rem] italic leading-snug text-[#1c1b19]",
            shadow,
          )}
        >
          {t.chaos.note}
        </div>
      );
    case "sheet":
      return (
        <div
          className={cn(
            "w-[min(15rem,60cqw)] overflow-hidden rounded-md border border-line-strong bg-[#111412] font-mono text-[0.6rem] text-fg/70",
            shadow,
          )}
        >
          <div className="flex items-center gap-1.5 border-b border-line bg-white/[0.03] px-2.5 py-1.5 text-fg/80">
            <FileSpreadsheet className="size-3 text-success/80" />
            pedidos_FINAL_v12.xlsx
          </div>
          {[
            ["B13", "Ana?", "378"],
            ["B14", "Sofía M.", "560"],
            ["B15", "???", "—"],
          ].map((cells) => (
            <div
              key={cells[0]}
              className="grid grid-cols-[2.2rem_1fr_3rem] divide-x divide-line border-b border-line last:border-b-0"
            >
              {cells.map((cell, i) => (
                <span key={i} className={cn("px-2 py-1", i === 0 && "text-subtle")}>
                  {cell}
                </span>
              ))}
            </div>
          ))}
        </div>
      );
    case "instagram":
      return (
        <div
          className={cn(
            "w-[min(14rem,56cqw)] rounded-2xl rounded-tr-sm border border-line-strong bg-surface-raised px-3.5 py-2.5 text-[0.8rem] leading-snug text-fg/90",
            shadow,
          )}
        >
          <p className="mb-1 flex items-center gap-1.5 font-mono text-[0.58rem] text-muted">
            <InstagramIcon className="size-3" /> @diego.t
          </p>
          {t.chaos.instagram}
        </div>
      );
    case "voice":
      return (
        <div
          className={cn(
            "flex w-[min(12.5rem,52cqw)] items-center gap-2.5 rounded-full border border-whatsapp/20 bg-[#16201b] py-2 pl-2 pr-4",
            shadow,
          )}
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-whatsapp/70 text-canvas">
            <Play className="size-3 fill-current" />
          </span>
          <span className="flex flex-1 items-center gap-[3px]">
            {WAVE.map((h, i) => (
              <span key={i} className="w-[2px] rounded-full bg-white/45" style={{ height: h }} />
            ))}
          </span>
          <span className="font-mono text-[0.58rem] text-white/45">0:42</span>
        </div>
      );
  }
}

/* ── Fila: pieza desordenada → fila del panel ──────────────────────── */

const statusDot: Record<Status, string> = {
  paid: "bg-success",
  pending: "bg-white/25",
  shipped: "bg-accent",
  onTheWay: "bg-fg/70",
};

function ChannelLabel({ channel }: { channel: Channel }) {
  const { t } = useI18n();
  const map: Record<Channel, { icon: ReactNode; label: string }> = {
    whatsapp: { icon: <WhatsAppIcon className="size-3.5" />, label: "WhatsApp" },
    instagram: { icon: <InstagramIcon className="size-3.5" />, label: "Instagram" },
    web: { icon: <Globe className="size-3.5" />, label: "Web" },
    store: { icon: <Store className="size-3.5" />, label: t.chaos.channelStore },
  };
  return (
    <span className="hidden items-center gap-2 text-muted sm:flex">
      <span className="text-subtle">{map[channel].icon}</span>
      {map[channel].label}
    </span>
  );
}

function assembleStyle(t: MotionValue<number>) {
  return { "--t": t } as unknown as MotionStyle;
}

function StoryRow({ row, index, progress }: { row: Row; index: number; progress: MotionValue<number> }) {
  const { t, l } = useI18n();
  const start = index * 0.07;
  const local = useTransform(progress, [start, start + 0.55], [0, 1]);

  return (
    <motion.li style={assembleStyle(local)} className={cn("assemble relative", row.scatter)}>
      <div
        className={cn(
          "ordered grid items-center gap-3 border-t border-line px-4 py-3.5 text-[0.85rem] sm:px-6",
          ROW_GRID,
        )}
      >
        <span className="font-mono text-xs text-subtle">{row.id}</span>
        <span className="truncate text-fg">{row.name}</span>
        <ChannelLabel channel={row.channel} />
        <span className="hidden text-right tabular-nums text-fg/85 sm:block">{l(row.total)}</span>
        <span className="flex items-center justify-end gap-2 text-xs text-muted">
          <span className={cn("size-1.5 rounded-full", statusDot[row.status])} />
          {t.chaos.status[row.status]}
        </span>
      </div>
      <div className="messy pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 sm:left-6">
        <Fragment kind={row.fragment} />
      </div>
    </motion.li>
  );
}

/** Piezas de "ruido" que no son pedidos: se diluyen en el centro del panel. */
function Noise({
  progress,
  start,
  scatter,
  children,
  className,
}: {
  progress: MotionValue<number>;
  start: number;
  scatter: string;
  children: ReactNode;
  className?: string;
}) {
  const local = useTransform(progress, [start, start + 0.5], [0, 1]);
  return (
    <motion.div
      style={assembleStyle(local)}
      className={cn("assemble pointer-events-none absolute left-1/2 top-1/2 z-10", scatter, className)}
    >
      <div className="messy -translate-x-1/2 -translate-y-1/2">{children}</div>
    </motion.div>
  );
}

/* ── Escenario ──────────────────────────────────────────────────────── */

export function ChaosToSystem() {
  const { t } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // La escena queda fija (sticky) mientras se ordena: el recorrido del "track"
  // es lo que avanza la animación. Pausas breves al inicio y al final.
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.5 });
  const assembled = useTransform(smooth, [0.08, 0.8], [0, 1]);
  const settled = useMotionValue(1);
  const progress = reduceMotion ? settled : assembled;

  const frame = useTransform(progress, [0.35, 0.8], [0, 1]);
  const before = useTransform(progress, [0.15, 0.4], [1, 0]);
  const after = useTransform(progress, [0.65, 0.9], [0, 1]);

  return (
    <div ref={trackRef} className={cn("relative", reduceMotion ? "" : "h-[210svh]")}>
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center pt-16">
        <div
          aria-hidden
          className="relative mx-auto aspect-[3/4] w-[min(100%,calc((100svh-12rem)*0.75))] select-none [container-type:size] sm:aspect-[16/10] sm:w-[min(100%,64rem,calc((100svh-12rem)*1.6))]"
        >
          <div className="absolute inset-x-0 top-1/2 mx-auto w-full -translate-y-1/2 sm:w-[78cqw]">
            {/* Marco del panel (aparece al ordenarse) */}
            <motion.div
              style={{ opacity: frame }}
              className="absolute inset-0 rounded-2xl border border-line-strong bg-surface shadow-[0_60px_120px_-40px_rgb(0_0_0/0.9)]"
            />

            <motion.div
              style={{ opacity: frame }}
              className="relative flex items-center justify-between gap-4 px-4 py-4 sm:px-6"
            >
              <div>
                <p className="text-sm font-medium text-fg">{t.chaos.panelTitle}</p>
                <p className="mt-0.5 font-mono text-[0.62rem] text-subtle">{t.chaos.panelMeta}</p>
              </div>
              <span className="font-mono text-[0.62rem] text-subtle">kantuta.store</span>
            </motion.div>

            <motion.div
              style={{ opacity: frame }}
              className={cn(
                "relative hidden gap-3 border-t border-line px-6 py-2.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-subtle sm:grid",
                ROW_GRID,
              )}
            >
              {t.chaos.columns.map((column, i) => (
                <span key={column} className={cn(i === 3 && "text-right", i === 4 && "text-right")}>
                  {column}
                </span>
              ))}
            </motion.div>

            <ul className="relative">
              {rows.map((row, index) => (
                <StoryRow key={row.id} row={row} index={index} progress={progress} />
              ))}
            </ul>

            <Noise
              progress={progress}
              start={0.05}
              scatter="[--dx:24cqw] [--dy:-10cqh] [--r:8deg] sm:[--dx:36cqw] sm:[--dy:-4cqh]"
            >
              <div className="w-[8.5rem] rounded-md border border-line-strong bg-surface-raised p-2 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.9)]">
                <div className="space-y-1.5 rounded-sm bg-white/[0.05] p-2.5">
                  <span className="block h-1.5 w-3/4 rounded-full bg-white/20" />
                  <span className="block h-1.5 w-1/2 rounded-full bg-white/10" />
                  <span className="block h-1.5 w-2/3 rounded-full bg-white/10" />
                  <span className="mt-3 block h-3 w-1/3 rounded-sm bg-white/25" />
                </div>
                <p className="mt-1.5 font-mono text-[0.56rem] text-subtle">{t.chaos.receipt}</p>
              </div>
            </Noise>
            <Noise
              progress={progress}
              start={0.12}
              className="hidden sm:block"
              scatter="sm:[--dx:-14cqw] sm:[--dy:-44cqh] sm:[--r:3deg]"
            >
              <div className="whitespace-nowrap rounded-2xl rounded-tl-sm border border-whatsapp/20 bg-[#16201b] px-3.5 py-2 text-[0.8rem] text-fg/90 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.9)]">
                {t.chaos.qr}
              </div>
            </Noise>
          </div>
        </div>

        {/* Leyenda: antes → después */}
        <div className="relative mx-auto mt-8 h-8 w-full max-w-xl text-center font-display text-xl italic text-muted sm:text-2xl">
          <motion.p style={{ opacity: before }} className="absolute inset-0">
            {t.chaos.before}
          </motion.p>
          <motion.p style={{ opacity: after }} className="absolute inset-0 text-fg/80">
            {t.chaos.after}
          </motion.p>
        </div>
      </div>
    </div>
  );
}
