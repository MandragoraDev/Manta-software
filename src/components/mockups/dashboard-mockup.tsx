"use client";

import { motion } from "framer-motion";
import {
  Bot,
  LayoutDashboard,
  Lock,
  Package,
  QrCode,
  Rocket,
  Search,
  Settings,
  ShoppingBag,
  Users,
} from "lucide-react";
import { useId, type CSSProperties } from "react";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";
import { MantaMark } from "@/components/brand/manta-mark";
import { areaPath, smoothPath } from "./mockup-utils";

const SALES = [
  31, 36, 34, 41, 39, 45, 43, 50, 47, 46, 54, 52, 58, 55, 61, 66, 63, 69, 67, 72, 70, 78, 75, 81, 79, 86, 90, 87, 94, 99,
];
const CHART_W = 600;
const CHART_H = 180;
const salesLine = smoothPath(SALES, CHART_W, CHART_H, 14);
const salesArea = areaPath(salesLine, CHART_W, CHART_H);

const kpis = [
  { key: "revenue", value: "$48,290", delta: "+18.2%", spark: [4, 6, 5, 8, 7, 10, 9, 12] },
  { key: "orders", value: "2,431", delta: "+12.5%", spark: [5, 4, 6, 6, 8, 7, 9, 11] },
  { key: "conversion", value: "4.8%", delta: "+0.9%", spark: [6, 5, 6, 7, 6, 8, 8, 9] },
  { key: "aiChats", value: "1,284", delta: "+32%", spark: [2, 4, 3, 6, 7, 9, 10, 13] },
] as const;

const navIcons = [LayoutDashboard, ShoppingBag, Users, Package, Bot, Settings];
const eventIcons = [ShoppingBag, QrCode, Bot, Rocket];
const eventTimes = ["2m", "5m", "12m", "1h"];
const eventColors = ["text-accent", "text-success", "text-secondary-soft", "text-amber-300"];

function Sparkline({ values }: { values: readonly number[] }) {
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="h-8 w-full">
      <path
        d={smoothPath([...values], 100, 30, 3)}
        fill="none"
        stroke="#22D3EE"
        strokeOpacity="0.8"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Mockup de dashboard para el hero (diseñado a 1120 px, escala con el contenedor). */
export function DashboardMockup({ className }: { className?: string }) {
  const { t } = useI18n();
  const gradientId = `sales-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <div aria-hidden className={cn("mockup w-full select-none overflow-hidden rounded-xl bg-[#090D17]", className)}>
      <div className="mockup-root" style={{ "--mockup-w": 1120 } as CSSProperties}>
        {/* Barra de ventana */}
        <div className="flex h-11 items-center gap-4 border-b border-white/[0.06] px-4">
          <div className="flex gap-2">
            <span className="size-3 rounded-full bg-[#FF5F57]/80" />
            <span className="size-3 rounded-full bg-[#FEBC2E]/80" />
            <span className="size-3 rounded-full bg-[#28C840]/80" />
          </div>
          <div className="mx-auto flex h-7 w-80 items-center justify-center gap-2 rounded-md bg-white/[0.04] text-xs text-white/40">
            <Lock className="size-3" />
            app.mantasoftware.com
          </div>
          <div className="w-14" />
        </div>

        <div className="flex">
          {/* Sidebar */}
          <aside className="flex w-52 shrink-0 flex-col gap-1 border-r border-white/[0.06] p-4">
            <div className="mb-5 flex items-center gap-2.5 px-2">
              <MantaMark strokeWidth={70} className="h-5 w-auto text-accent" />
              <span className="text-sm font-semibold text-fg">Manta OS</span>
            </div>
            {t.mockup.nav.map((label, i) => {
              const Icon = navIcons[i] ?? LayoutDashboard;
              return (
                <div
                  key={label}
                  className={cn(
                    "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm",
                    i === 0 ? "bg-accent/10 text-accent" : "text-white/45",
                  )}
                >
                  <Icon className="size-4" />
                  {label}
                </div>
              );
            })}
            <div className="mt-auto rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <div className="flex items-center gap-2 text-xs text-white/70">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-success/70" />
                  <span className="relative size-2 rounded-full bg-success" />
                </span>
                {t.mockup.aiChats}
              </div>
              <p className="mt-1.5 font-display text-lg font-semibold text-fg">24/7</p>
            </div>
          </aside>

          {/* Contenido */}
          <div className="flex min-w-0 flex-1 flex-col gap-5 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <p className="font-display text-xl font-semibold tracking-tight text-fg">{t.mockup.overview}</p>
                <span className="flex items-center gap-1.5 rounded-full border border-success/25 bg-success/10 px-2 py-0.5 text-xs text-success">
                  <span className="size-1.5 rounded-full bg-success" />
                  {t.mockup.live}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-56 items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 text-xs text-white/30">
                  <Search className="size-3.5" />
                  ⌘K
                </div>
                <div className="flex -space-x-2">
                  <span className="size-8 rounded-full border-2 border-[#090D17] bg-gradient-to-br from-accent to-secondary" />
                  <span className="size-8 rounded-full border-2 border-[#090D17] bg-gradient-to-br from-amber-300 to-rose-400" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {kpis.map((kpi) => (
                <div key={kpi.key} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <p className="text-xs text-white/45">{t.mockup[kpi.key]}</p>
                  <div className="mt-2 flex items-end justify-between gap-2">
                    <p className="font-display text-2xl font-semibold tracking-tight text-fg">{kpi.value}</p>
                    <span className="mb-1 rounded-full bg-success/10 px-1.5 py-0.5 text-2xs font-medium text-success">
                      {kpi.delta}
                    </span>
                  </div>
                  <div className="mt-3">
                    <Sparkline values={kpi.spark} />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-white/45">{t.mockup.salesTrend}</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-fg">$148,920</p>
                  </div>
                  <div className="flex gap-1 rounded-lg bg-white/[0.04] p-1 text-2xs text-white/40">
                    <span className="rounded-md px-2 py-1">7D</span>
                    <span className="rounded-md bg-white/10 px-2 py-1 text-fg">30D</span>
                    <span className="rounded-md px-2 py-1">90D</span>
                  </div>
                </div>
                <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} preserveAspectRatio="none" className="mt-4 h-44 w-full">
                  <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#22D3EE" stopOpacity="0.35" />
                      <stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[0.25, 0.5, 0.75].map((f) => (
                    <line
                      key={f}
                      x1="0"
                      x2={CHART_W}
                      y1={CHART_H * f}
                      y2={CHART_H * f}
                      stroke="white"
                      strokeOpacity="0.05"
                      vectorEffect="non-scaling-stroke"
                    />
                  ))}
                  <motion.path
                    d={salesArea}
                    fill={`url(#${gradientId})`}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.8 }}
                  />
                  <motion.path
                    d={salesLine}
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.5"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1], delay: 0.4 }}
                  />
                </svg>
                <div className="mt-2 flex justify-between text-2xs text-white/30">
                  <span>01</span>
                  <span>08</span>
                  <span>15</span>
                  <span>22</span>
                  <span>30</span>
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-fg">{t.mockup.activity}</p>
                  <span className="text-2xs text-white/35">{t.mockup.today}</span>
                </div>
                <ul className="mt-4 flex flex-col gap-3.5">
                  {t.mockup.events.map((event, i) => {
                    const Icon = eventIcons[i] ?? Rocket;
                    return (
                      <li key={event} className="flex items-center gap-3">
                        <span
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04]",
                            eventColors[i],
                          )}
                        >
                          <Icon className="size-4" />
                        </span>
                        <span className="min-w-0 flex-1 truncate text-xs text-white/70">{event}</span>
                        <span className="text-2xs text-white/30">{eventTimes[i]}</span>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-5 h-px bg-white/[0.06]" />
                <div className="mt-4 flex items-center justify-between text-xs">
                  <span className="text-white/45">{t.mockup.conversion}</span>
                  <span className="font-medium text-success">+24%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-accent to-secondary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
