"use client";

import {
  BarChart3,
  Bot,
  Check,
  CheckCheck,
  ChevronLeft,
  Clock,
  Home,
  MapPin,
  Package,
  Search,
  ShoppingBag,
  Store,
  TrendingUp,
  User,
  Zap,
} from "lucide-react";
import type { MockupVariant } from "@/data/projects";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";
import { MockupFrame, QrCode, Skel, areaPath, smoothPath } from "./mockup-utils";

/* ── E-commerce con pago QR ─────────────────────────────────────────── */

const products = [
  { from: "from-rose-300/80", to: "to-amber-200/70", price: "Bs 189" },
  { from: "from-fuchsia-300/70", to: "to-rose-400/70", price: "Bs 249" },
  { from: "from-amber-200/80", to: "to-orange-400/60", price: "Bs 159" },
];

function EcommerceMockup() {
  const { t } = useI18n();
  return (
    <MockupFrame accent="244 114 182">
      <div className="absolute left-10 top-10 h-105 w-135 overflow-hidden rounded-xl border border-white/10 bg-[#0D111C] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]">
        <div className="flex h-8 items-center gap-1.5 border-b border-white/[0.06] px-3">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="mx-auto rounded-md bg-white/[0.05] px-6 py-0.5 text-2xs text-white/40">kantuta.store</span>
        </div>
        <div className="flex items-center justify-between px-5 py-3">
          <span className="font-display text-sm font-bold tracking-[0.25em] text-fg">KANTUTA</span>
          <div className="flex gap-3">
            <Skel className="w-10" />
            <Skel className="w-12" />
            <Skel className="w-9" />
          </div>
          <div className="relative text-white/70">
            <ShoppingBag className="size-4" />
            <span className="absolute -right-1.5 -top-1.5 flex size-3.5 items-center justify-center rounded-full bg-[rgb(var(--pm))] text-2xs font-bold text-[#0D111C]">
              2
            </span>
          </div>
        </div>
        <div className="relative mx-5 flex h-24 items-center overflow-hidden rounded-lg bg-gradient-to-r from-rose-400/40 via-fuchsia-400/25 to-amber-300/30 px-5">
          <div>
            <p className="text-2xs uppercase tracking-[0.2em] text-white/70">{t.mockup.newCollection}</p>
            <p className="mt-1 font-display text-xl font-semibold text-fg">2025 · Andes</p>
            <span className="mt-2 inline-block rounded-full bg-white px-3 py-1 text-2xs font-semibold text-[#0D111C]">Shop</span>
          </div>
          <div className="absolute -right-6 -top-8 size-36 rounded-full bg-gradient-to-br from-amber-200/60 to-rose-400/50 blur-[2px]" />
        </div>
        <div className="grid grid-cols-3 gap-3 px-5 pt-4">
          {products.map((product, i) => (
            <div key={i} className="flex flex-col gap-2">
              <div className={cn("relative h-30 overflow-hidden rounded-lg bg-gradient-to-br", product.from, product.to)}>
                <div className="absolute bottom-3 left-1/2 h-18 w-14 -translate-x-1/2 rounded-t-[40%] rounded-b-md bg-white/35" />
              </div>
              <Skel className="w-4/5" />
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-fg">{product.price}</span>
                <span className="rounded-full border border-white/15 px-2 py-0.5 text-2xs text-white/70">
                  {t.mockup.addToCart}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute right-10 top-20 w-60 rounded-2xl border border-white/10 bg-[#111726]/95 p-5 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)]">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-fg">{t.mockup.payQr}</p>
          <Zap className="size-4 text-[rgb(var(--pm))]" />
        </div>
        <p className="mt-1 font-display text-2xl font-semibold text-fg">Bs 349.00</p>
        <div className="mt-4 rounded-xl bg-white p-2.5">
          <QrCode className="aspect-square w-full" />
        </div>
        <p className="mt-3 text-center text-2xs text-white/45">{t.mockup.scanToPay}</p>
        <div className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-success/15 py-1.5 text-xs font-medium text-success">
          <Check className="size-3.5" />
          {t.mockup.paid}
        </div>
      </div>
    </MockupFrame>
  );
}

/* ── Agente de WhatsApp con IA ─────────────────────────────────────── */

function ChatMockup() {
  const { t } = useI18n();
  const stock = [
    { sku: "SKU-2041", value: 82 },
    { sku: "SKU-1187", value: 54 },
    { sku: "SKU-0932", value: 31 },
    { sku: "SKU-1550", value: 12 },
  ];
  return (
    <MockupFrame accent="37 211 102">
      <div className="absolute left-14 top-6 flex h-118 w-62 flex-col overflow-hidden rounded-3xl border-[calc(var(--u)*4)] border-[#1c2431] bg-[#0B141A] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)]">
        <div className="flex items-center gap-2 bg-[#1F2C34] px-3 py-2.5">
          <ChevronLeft className="size-4 text-white/60" />
          <span className="flex size-7 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 text-[#0B141A]">
            <Bot className="size-4" />
          </span>
          <div className="leading-tight">
            <p className="text-xs font-semibold text-fg">Ayni AI</p>
            <p className="text-2xs text-emerald-300/80">{t.mockup.typing}</p>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2 p-3 text-xs">
          <div className="ml-auto max-w-[80%] rounded-lg rounded-tr-none bg-[#005C4B] px-2.5 py-1.5 text-white/90">
            {t.mockup.aiQuestion}
            <span className="ml-2 inline-flex items-center gap-0.5 text-2xs text-white/50">
              10:24 <CheckCheck className="size-3 text-sky-300" />
            </span>
          </div>
          <div className="max-w-[85%] rounded-lg rounded-tl-none bg-[#1F2C34] px-2.5 py-1.5 text-white/90">
            {t.mockup.aiAnswer}
          </div>
          <div className="w-[78%] overflow-hidden rounded-lg bg-[#1F2C34]">
            <div className="h-16 bg-gradient-to-br from-emerald-300/50 to-cyan-400/40" />
            <div className="flex items-center justify-between px-2.5 py-2">
              <div className="flex flex-col gap-1">
                <Skel className="w-16" />
                <span className="text-2xs text-emerald-300">Stock: 12</span>
              </div>
              <span className="text-xs font-semibold text-fg">$24.90</span>
            </div>
          </div>
          <div className="ml-auto rounded-lg rounded-tr-none bg-[#005C4B] px-2.5 py-1.5 text-white/90">👍</div>
          <div className="flex w-fit items-center gap-2 rounded-lg rounded-tl-none bg-[#1F2C34] px-2.5 py-1.5 text-white/90">
            <span className="flex size-5 items-center justify-center rounded bg-white p-0.5">
              <QrCode className="size-full" />
            </span>
            {t.mockup.payQr}
          </div>
          <div className="mt-auto flex w-fit gap-1 rounded-full bg-[#1F2C34] px-3 py-2">
            <span className="typing-dot size-1.5 rounded-full bg-white/60" />
            <span className="typing-dot size-1.5 rounded-full bg-white/60 [--d:0.15s]" />
            <span className="typing-dot size-1.5 rounded-full bg-white/60 [--d:0.3s]" />
          </div>
        </div>
        <div className="flex items-center gap-2 bg-[#1F2C34] px-3 py-2">
          <span className="h-6 flex-1 rounded-full bg-[#2A3942]" />
          <span className="size-6 rounded-full bg-emerald-500" />
        </div>
      </div>

      <div className="absolute right-10 top-10 flex w-90 flex-col gap-4">
        <div className="rounded-2xl border border-white/10 bg-[#111726]/90 p-4">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm font-semibold text-fg">
              <Package className="size-4 text-[rgb(var(--pm))]" />
              {t.mockup.stockSynced}
            </p>
            <span className="size-2 rounded-full bg-success shadow-[0_0_8px_rgb(52_211_153)]" />
          </div>
          <ul className="mt-3 flex flex-col gap-2.5">
            {stock.map((row) => (
              <li key={row.sku} className="flex items-center gap-3 text-2xs">
                <span className="w-16 font-mono text-white/50">{row.sku}</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                    style={{ width: `${row.value}%` }}
                  />
                </span>
                <span className="w-6 text-right text-white/70">{row.value}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-white/10 bg-[#111726]/90 p-4">
            <p className="text-2xs text-white/45">{t.mockup.aiChats}</p>
            <p className="mt-1 font-display text-2xl font-semibold text-fg">1,284</p>
            <p className="mt-1 flex items-center gap-1 text-2xs text-success">
              <TrendingUp className="size-3" /> +32%
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#111726]/90 p-4">
            <svg viewBox="0 0 36 36" className="size-14 -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" stroke="white" strokeOpacity="0.08" strokeWidth="4" />
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="none"
                stroke="rgb(37 211 102)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${0.7 * 94.25} 94.25`}
              />
            </svg>
            <div>
              <p className="font-display text-xl font-semibold text-fg">70%</p>
              <p className="text-2xs text-white/45">IA</p>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#111726]/90 px-4 py-3 text-2xs text-white/60">
          {["WhatsApp", "IA", "Stock", "QR"].map((node, i) => (
            <span key={node} className="flex items-center gap-2">
              <span
                className={cn(
                  "rounded-md border px-2 py-1",
                  i === 1 ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300" : "border-white/10",
                )}
              >
                {node}
              </span>
              {i < 3 ? <span className="h-px w-4 bg-white/20" /> : null}
            </span>
          ))}
        </div>
      </div>
    </MockupFrame>
  );
}

/* ── Dashboard analítico ───────────────────────────────────────────── */

const BRANCHES = [62, 48, 75, 54, 88, 66, 92, 58, 70, 81, 64, 96];
const FORECAST = [40, 46, 44, 52, 57, 55, 63, 68, 66, 74, 79, 86];
const forecastLine = smoothPath(FORECAST, 400, 120, 10);

function AnalyticsMockup() {
  const { t } = useI18n();
  return (
    <MockupFrame accent="129 140 248">
      <div className="absolute inset-8 flex overflow-hidden rounded-xl border border-white/10 bg-[#0D111C] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8)]">
        <div className="flex w-12 flex-col items-center gap-4 border-r border-white/[0.06] py-4 text-white/35">
          <span className="flex size-7 items-center justify-center rounded-lg bg-[rgb(var(--pm)/0.2)] text-[rgb(var(--pm))]">
            <BarChart3 className="size-4" />
          </span>
          <Store className="size-4" />
          <Package className="size-4" />
          <User className="size-4" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-4 p-5">
          <div className="flex items-center justify-between">
            <p className="font-display text-base font-semibold text-fg">Illari Insights</p>
            <div className="flex gap-2">
              <span className="rounded-md border border-white/10 px-2 py-1 text-2xs text-white/50">{t.mockup.branches}: 12</span>
              <span className="rounded-md bg-[rgb(var(--pm)/0.18)] px-2 py-1 text-2xs text-[rgb(var(--pm))]">2025</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: t.mockup.revenue, value: "$312k", delta: "+14%" },
              { label: t.mockup.margin, value: "28.4%", delta: "+2.1" },
              { label: t.mockup.orders, value: "18.6k", delta: "+9%" },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                <p className="text-2xs text-white/45">{kpi.label}</p>
                <div className="mt-1 flex items-end justify-between">
                  <p className="font-display text-xl font-semibold text-fg">{kpi.value}</p>
                  <span className="text-2xs text-success">{kpi.delta}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-5 gap-3">
            <div className="col-span-3 flex flex-col rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
              <p className="text-2xs text-white/45">{t.mockup.branches}</p>
              <div className="mt-3 flex flex-1 items-end gap-1.5">
                {BRANCHES.map((value, i) => (
                  <span
                    key={i}
                    className={cn(
                      "flex-1 rounded-t-sm",
                      i === 11
                        ? "bg-gradient-to-t from-[rgb(var(--pm))] to-accent shadow-[0_0_12px_rgb(129_140_248/0.6)]"
                        : "bg-[rgb(var(--pm)/0.35)]",
                    )}
                    style={{ height: `${value}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="col-span-2 flex flex-col gap-3">
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                <p className="text-2xs text-white/45">{t.mockup.forecast}</p>
                <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="mt-1 h-12 w-full">
                  <path d={areaPath(forecastLine, 400, 120)} fill="rgb(129 140 248 / 0.15)" />
                  <path
                    d={forecastLine}
                    fill="none"
                    stroke="rgb(129 140 248)"
                    strokeWidth="2"
                    strokeDasharray="6 5"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </div>
              <div className="flex-1 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                <p className="text-2xs text-white/45">{t.mockup.topProducts}</p>
                <ul className="mt-2 flex flex-col gap-2">
                  {[86, 64, 48, 32].map((value) => (
                    <li key={value} className="flex items-center gap-2">
                      <Skel className="w-10 shrink-0" />
                      <span className="h-1.5 flex-1 rounded-full bg-white/[0.05]">
                        <span
                          className="block h-full rounded-full bg-gradient-to-r from-[rgb(var(--pm))] to-accent"
                          style={{ width: `${value}%` }}
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MockupFrame>
  );
}

/* ── App móvil de pedidos ──────────────────────────────────────────── */

function MobileMockup() {
  const { t } = useI18n();
  const orders = [
    { id: "#1042", status: t.mockup.inKitchen, tone: "bg-orange-400/15 text-orange-300" },
    { id: "#1041", status: t.mockup.onTheWay, tone: "bg-cyan-400/15 text-cyan-300" },
    { id: "#1040", status: t.mockup.delivered, tone: "bg-emerald-400/15 text-emerald-300" },
    { id: "#1039", status: t.mockup.delivered, tone: "bg-emerald-400/15 text-emerald-300" },
  ];
  return (
    <MockupFrame accent="251 146 60">
      {/* Teléfono 1: lista de pedidos */}
      <div className="absolute left-20 top-8 flex h-110 w-56 flex-col overflow-hidden rounded-3xl border-[calc(var(--u)*4)] border-[#1c2431] bg-[#0D111C] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)]">
        <div className="px-4 pb-3 pt-5">
          <p className="text-2xs text-white/45">Chaski</p>
          <p className="font-display text-base font-semibold text-fg">{t.mockup.ordersToday}</p>
          <div className="mt-2 flex h-7 items-center gap-2 rounded-lg bg-white/[0.05] px-2.5 text-2xs text-white/35">
            <Search className="size-3" />
          </div>
        </div>
        <ul className="flex flex-1 flex-col gap-2 px-3">
          {orders.map((order) => (
            <li key={order.id} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-fg">{order.id}</span>
                <span className={cn("rounded-full px-2 py-0.5 text-2xs font-medium", order.tone)}>{order.status}</span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <Skel className="w-20" />
                <span className="text-2xs text-white/60">Bs 86</span>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex justify-around border-t border-white/[0.06] py-3 text-white/40">
          <Home className="size-4 text-[rgb(var(--pm))]" />
          <ShoppingBag className="size-4" />
          <MapPin className="size-4" />
          <User className="size-4" />
        </div>
      </div>

      {/* Teléfono 2: mapa y ruta */}
      <div className="absolute left-86 top-14 flex h-110 w-56 flex-col overflow-hidden rounded-3xl border-[calc(var(--u)*4)] border-[#1c2431] bg-[#0E1420] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)]">
        <div className="relative flex-1">
          <svg viewBox="0 0 200 300" preserveAspectRatio="none" className="absolute inset-0 size-full">
            {[40, 90, 150, 210, 260].map((y) => (
              <line key={`h${y}`} x1="0" x2="200" y1={y} y2={y + 12} stroke="white" strokeOpacity="0.06" strokeWidth="6" />
            ))}
            {[30, 85, 140, 180].map((x) => (
              <line key={`v${x}`} x1={x} x2={x - 10} y1="0" y2="300" stroke="white" strokeOpacity="0.06" strokeWidth="5" />
            ))}
            <path
              d="M 40 250 C 60 220 50 190 85 175 C 120 160 110 120 140 100 C 160 85 150 60 165 45"
              fill="none"
              stroke="rgb(251 146 60)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="1 9"
            />
            <circle cx="40" cy="250" r="7" fill="rgb(251 146 60)" />
            <circle cx="40" cy="250" r="14" fill="rgb(251 146 60)" fillOpacity="0.2" />
            <circle cx="165" cy="45" r="7" fill="#22D3EE" />
          </svg>
          <span className="absolute left-[42%] top-[50%] flex size-7 items-center justify-center rounded-full bg-[rgb(var(--pm))] text-[#0E1420] shadow-[0_0_16px_rgb(251_146_60/0.8)]">
            <Zap className="size-3.5" />
          </span>
        </div>
        <div className="m-3 rounded-xl border border-white/[0.08] bg-[#151c2b] p-3">
          <div className="flex items-center gap-2">
            <span className="size-7 rounded-full bg-gradient-to-br from-orange-300 to-rose-400" />
            <div className="flex-1">
              <p className="text-2xs text-white/45">{t.mockup.route}</p>
              <p className="text-xs font-semibold text-fg">ETA 12 min</p>
            </div>
            <Clock className="size-4 text-[rgb(var(--pm))]" />
          </div>
          <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-white/[0.08]">
            <div className="h-full w-[64%] rounded-full bg-gradient-to-r from-orange-400 to-amber-300" />
          </div>
        </div>
      </div>

      {/* Tarjeta flotante */}
      <div className="absolute right-12 top-44 w-44 rounded-2xl border border-white/10 bg-[#111726]/95 p-4 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)]">
        <p className="text-2xs text-white/45">{t.mockup.delivered}</p>
        <p className="mt-1 font-display text-2xl font-semibold text-fg">2,418</p>
        <p className="mt-1 flex items-center gap-1 text-2xs text-success">
          <TrendingUp className="size-3" /> -18 min
        </p>
      </div>
    </MockupFrame>
  );
}

const variants: Record<MockupVariant, () => React.JSX.Element> = {
  ecommerce: EcommerceMockup,
  chat: ChatMockup,
  analytics: AnalyticsMockup,
  mobile: MobileMockup,
};

export function ProjectMockup({ variant }: { variant: MockupVariant }) {
  const Component = variants[variant];
  return <Component />;
}
