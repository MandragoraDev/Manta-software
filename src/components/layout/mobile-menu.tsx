"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { navLinks, siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/provider";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { MantaLogo } from "@/components/brand/manta-logo";
import { ButtonLink } from "@/components/ui/button";
import { socialMeta, socialOrder } from "@/components/ui/social-icons";
import { LanguageSwitcher } from "./language-switcher";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  isActive: (href: string) => boolean;
};

/** Menú móvil a pantalla completa con entrada escalonada. */
export function MobileMenu({ open, onClose, isActive }: MobileMenuProps) {
  const { t } = useI18n();
  const lenis = useLenis();

  // Bloquea el scroll y permite cerrar con Escape mientras está abierto.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, lenis, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.openMenu}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.1 } }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-canvas/[0.97] backdrop-blur-2xl lg:hidden"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(34_211_238/0.16),transparent)]"
          />
          <div className="relative flex h-[4.75rem] items-center justify-between px-6 pt-3">
            <Link href="/" onClick={onClose} aria-label={siteConfig.name}>
              <MantaLogo />
            </Link>
            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label={t.nav.closeMenu}
              className="flex size-11 items-center justify-center rounded-full border border-line bg-white/[0.04] text-fg"
            >
              <X className="size-5" />
            </button>
          </div>

          <motion.ul
            className="relative mt-8 flex flex-col px-6"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{
              hidden: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
              visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
            }}
          >
            {navLinks.map((link, index) => (
              <motion.li
                key={link.href}
                variants={{
                  hidden: { opacity: 0, y: 32 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
                }}
                className="border-b border-line"
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="group flex items-baseline gap-4 py-5"
                >
                  <span className="font-mono text-xs text-subtle">0{index + 1}</span>
                  <span
                    className={cn(
                      "font-display text-4xl font-semibold tracking-[-0.03em] transition-colors",
                      isActive(link.href) ? "text-accent" : "text-fg group-hover:text-accent",
                    )}
                  >
                    {t.nav[link.key]}
                  </span>
                </Link>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.45, duration: 0.7, ease: EASE_OUT } }}
            exit={{ opacity: 0 }}
            className="relative mt-auto flex flex-col gap-6 px-6 pb-10 pt-10"
          >
            <div className="flex items-center justify-between gap-4">
              <LanguageSwitcher size="lg" />
              <ButtonLink href="/contacto" onClick={onClose} arrow>
                {t.nav.cta}
              </ButtonLink>
            </div>
            <div className="flex items-center gap-2">
              {socialOrder.map((id) => {
                const { Icon, label } = socialMeta[id];
                return (
                  <a
                    key={id}
                    href={siteConfig.socials[id]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:text-fg"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                );
              })}
            </div>
            <p className="font-mono text-xs text-subtle">{t.nav.mobileTagline}</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
