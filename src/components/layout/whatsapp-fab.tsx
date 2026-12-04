"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/provider";
import { EASE_OUT } from "@/lib/motion";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/social-icons";

/** Botón flotante de WhatsApp con tooltip. */
export function WhatsAppFab() {
  const { t, l } = useI18n();
  const [showTip, setShowTip] = useState(false);

  return (
    <div className="enter-up fixed bottom-5 right-5 z-40 [--d:1.6s] sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {showTip ? (
          <motion.span
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="glass pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-fg shadow-xl"
          >
            {t.common.whatsappTooltip}
          </motion.span>
        ) : null}
      </AnimatePresence>
      <a
        href={whatsappLink(l(siteConfig.whatsapp.message))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.common.whatsappAria}
        onMouseEnter={() => setShowTip(true)}
        onMouseLeave={() => setShowTip(false)}
        onFocus={() => setShowTip(true)}
        onBlur={() => setShowTip(false)}
        className="group relative flex size-14 items-center justify-center rounded-full border border-white/10 bg-surface/85 text-whatsapp shadow-[0_18px_40px_-12px_rgb(0_0_0/0.7),0_0_0_1px_rgb(37_211_102/0.15)] backdrop-blur-xl transition-[transform,background-color] duration-300 ease-out-expo hover:scale-105 hover:bg-surface"
      >
        <span aria-hidden className="absolute inset-0 rounded-full border border-whatsapp/40 animate-pulse-ring" />
        <WhatsAppIcon className="size-6" />
      </a>
    </div>
  );
}
