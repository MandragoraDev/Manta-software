"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Clock, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/button";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { WhatsAppIcon, socialHandle, socialMeta, socialOrder } from "@/components/ui/social-icons";
import { SpotlightCard } from "@/components/ui/spotlight-card";

/* ── Reloj local de la oficina (solo cliente) ──────────────────────── */

const WEEKDAYS: Record<string, number> = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };

function subscribeClock(callback: () => void) {
  const id = window.setInterval(callback, 15_000);
  return () => window.clearInterval(id);
}

function getClockSnapshot() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: siteConfig.location.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("weekday")}|${get("hour")}|${get("minute")}`;
}

function useOfficeClock() {
  const snapshot = useSyncExternalStore(subscribeClock, getClockSnapshot, () => null);
  if (!snapshot) return null;
  const [weekday, hour, minute] = snapshot.split("|");
  const day = WEEKDAYS[weekday] ?? 0;
  const h = Number(hour);
  const { days, open, close } = siteConfig.businessHours;
  return { time: `${hour}:${minute}`, isOpen: days.includes(day) && h >= open && h < close };
}

/* ── Copiar email ──────────────────────────────────────────────────── */

function CopyEmailButton() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const timeout = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timeout.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
    } catch {
      const field = document.createElement("textarea");
      field.value = siteConfig.email;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "relative inline-flex h-10 min-w-[9.5rem] items-center justify-center overflow-hidden rounded-full border px-4 text-sm font-medium transition-colors duration-300",
        copied ? "border-success/40 bg-success/10 text-success" : "border-line-strong text-fg hover:bg-white/[0.05]",
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "copied" : "copy"}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -14, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="flex items-center gap-2"
          aria-live="polite"
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? t.contactPage.copied : t.contactPage.copyEmail}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/* ── Columna de contacto directo ───────────────────────────────────── */

export function ContactInfo() {
  const { t, l } = useI18n();
  const c = t.contactPage;
  const clock = useOfficeClock();

  return (
    <RevealGroup className="flex flex-col gap-4" stagger={0.08}>
      <RevealItem>
        <SpotlightCard glow="37 211 102" innerClassName="p-7 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-whatsapp/15 text-whatsapp">
              <WhatsAppIcon className="size-6" />
            </span>
            <div>
              <h2 className="font-sans text-lg font-semibold tracking-normal text-fg">{c.whatsappTitle}</h2>
              <p className="mt-1 text-muted">{c.whatsappBody}</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-sm text-fg/80">{siteConfig.whatsapp.display}</span>
            <ButtonLink
              href={whatsappLink(l(siteConfig.whatsapp.message))}
              external
              variant="whatsapp"
              icon={<WhatsAppIcon className="size-4" />}
            >
              {c.whatsappCta}
            </ButtonLink>
          </div>
        </SpotlightCard>
      </RevealItem>

      <RevealItem>
        <SpotlightCard innerClassName="p-7 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <Mail className="size-5" />
            </span>
            <div className="min-w-0">
              <h2 className="font-sans text-lg font-semibold tracking-normal text-fg">{c.emailTitle}</h2>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-1 block break-all text-muted transition-colors hover:text-accent"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>
          <div className="mt-6">
            <CopyEmailButton />
          </div>
        </SpotlightCard>
      </RevealItem>

      <RevealItem>
        <div className="rounded-3xl border border-line bg-surface/40 p-7 sm:p-8">
          <h2 className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-subtle">{c.socialTitle}</h2>
          <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {socialOrder.map((id) => {
              const { Icon, label } = socialMeta[id];
              const url = siteConfig.socials[id];
              return (
                <li key={id}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] p-3 transition-[border-color,background-color] duration-300 hover:border-accent/40 hover:bg-accent/[0.06]"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-fg transition-colors group-hover:text-accent">
                      <Icon className="size-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-fg">{label}</span>
                      <span className="block truncate font-mono text-[0.68rem] text-subtle">{socialHandle(url)}</span>
                    </span>
                    <ArrowUpRight className="size-4 shrink-0 text-subtle transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </RevealItem>

      <RevealItem>
        <div className="flex flex-col gap-5 rounded-3xl border border-line bg-surface/40 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/[0.05] text-accent">
              <Clock className="size-5" />
            </span>
            <div>
              <h2 className="font-sans text-lg font-semibold tracking-normal text-fg">{c.hoursTitle}</h2>
              <p className="mt-1 text-muted">{c.hours}</p>
              <p className="font-mono text-xs text-subtle">{c.timezone}</p>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-canvas/50 px-4 py-3 sm:text-right">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-subtle">{c.localTime}</p>
            <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-fg">{clock?.time ?? "--:--"}</p>
            {clock ? (
              <p className={cn("mt-1 flex items-center gap-1.5 text-xs sm:justify-end", clock.isOpen ? "text-success" : "text-muted")}>
                <span className={cn("size-1.5 rounded-full", clock.isOpen ? "bg-success" : "bg-subtle")} />
                {clock.isOpen ? c.open : c.closed}
              </p>
            ) : null}
          </div>
        </div>
      </RevealItem>
    </RevealGroup>
  );
}
