"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { navLinks, siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";
import { MantaLogo } from "@/components/brand/manta-logo";
import { ButtonLink } from "@/components/ui/button";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";

export function Navbar() {
  const pathname = usePathname();
  const { t } = useI18n();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  // El menú queda "atado" a la ruta donde se abrió: al navegar se cierra solo.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 24));

  const isActive = useCallback(
    (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)),
    [pathname],
  );
  const closeMenu = useCallback(() => setMenuPath(null), []);

  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-full bg-accent px-4 py-2 font-semibold text-canvas focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100]"
      >
        {t.nav.skip}
      </a>

      <header className="enter-down fixed inset-x-0 top-0 z-50 px-3 pt-3 [--d:0.1s] sm:px-5 sm:pt-4">
        <nav
          aria-label={siteConfig.name}
          className={cn(
            "mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-2xl border pl-4 pr-2.5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-out-expo sm:pl-5",
            scrolled
              ? "border-line bg-canvas/65 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.75)] backdrop-blur-xl backdrop-saturate-150"
              : "border-transparent bg-transparent",
          )}
        >
          <Link href="/" aria-label={`${siteConfig.name} — ${t.nav.home}`} className="shrink-0">
            <MantaLogo />
          </Link>

          <ul className="hidden items-center lg:flex" onMouseLeave={() => setHovered(null)}>
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onMouseEnter={() => setHovered(link.href)}
                    className={cn(
                      "relative isolate block px-4 py-2 text-sm font-medium transition-colors duration-300",
                      active ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {hovered === link.href ? (
                      <motion.span
                        layoutId="nav-hover"
                        aria-hidden
                        className="absolute inset-0 -z-10 rounded-full bg-white/[0.06]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    <span className="i18n-fade">{t.nav[link.key]}</span>
                    {active ? (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden
                        className="absolute inset-x-4 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            <LanguageSwitcher className="hidden sm:flex" />
            <ButtonLink href="/contacto" size="sm" magnetic className="hidden md:inline-flex">
              <span className="i18n-fade">{t.nav.cta}</span>
            </ButtonLink>
            <button
              type="button"
              onClick={() => setMenuPath(pathname)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={t.nav.openMenu}
              className="flex size-11 items-center justify-center rounded-xl border border-line bg-white/[0.04] text-fg transition-colors hover:bg-white/[0.08] lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} isActive={isActive} />
    </>
  );
}
