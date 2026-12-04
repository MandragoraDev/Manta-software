"use client";

import { motion } from "framer-motion";
import { useId } from "react";
import { locales } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className, size = "sm" }: { className?: string; size?: "sm" | "lg" }) {
  const { locale, setLocale, t } = useI18n();
  const pillId = useId();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn(
        "relative flex items-center rounded-full border border-line bg-white/[0.03] p-0.5 font-mono font-medium",
        size === "lg" ? "text-sm" : "text-[0.7rem]",
        className,
      )}
    >
      {locales.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            onClick={() => setLocale(code)}
            className={cn(
              "relative isolate rounded-full uppercase tracking-wider transition-colors duration-300",
              size === "lg" ? "px-4 py-2" : "px-2.5 py-1",
              active ? "text-canvas" : "text-muted hover:text-fg",
            )}
          >
            {active ? (
              <motion.span
                layoutId={pillId}
                aria-hidden
                className="absolute inset-0 -z-10 rounded-full bg-accent shadow-[0_0_16px_rgb(34_211_238/0.45)]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            {code}
          </button>
        );
      })}
    </div>
  );
}
