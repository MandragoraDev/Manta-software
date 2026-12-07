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
            className="glass pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-lg px-3.5 py-2 text-[0.82rem] text-fg"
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
        className="group relative flex size-12 items-center justify-center rounded-full border border-line-strong bg-surface/90 text-fg/80 backdrop-blur-xl transition-[color,border-color,background-color] duration-300 ease-out-expo hover:border-white/25 hover:text-whatsapp"
      >
        <WhatsAppIcon className="size-5" />
      </a>
    </div>
  );
}
