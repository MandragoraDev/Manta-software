"use client";

import { useLenis } from "lenis/react";
import { ArrowUp, ArrowUpRight, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { navLinks, siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/provider";
import { whatsappLink } from "@/lib/whatsapp";
import { MantaLogo } from "@/components/brand/manta-logo";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";
import { WhatsAppIcon, socialMeta, socialOrder } from "@/components/ui/social-icons";

const noopSubscribe = () => () => {};

/** Año actual solo en el cliente (el HTML se prerenderiza en build). */
function useCurrentYear() {
  return useSyncExternalStore(
    noopSubscribe,
    () => new Date().getFullYear(),
    () => null,
  );
}

export function Footer() {
  const { t, l } = useI18n();
  const lenis = useLenis();
  const year = useCurrentYear();

  const scrollTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="i18n-fade relative isolate overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 left-1/2 -z-10 h-[34rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(99_102_241/0.16),transparent)]"
      />

      {/* Gran llamada a la acción tipográfica */}
      <div className="container-page py-24 sm:py-32">
        <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-6">
            <Eyebrow>{t.footer.ctaEyebrow}</Eyebrow>
            <Link href="/contacto" className="group block max-w-4xl">
              <h2 className="text-gradient text-5xl font-semibold leading-[0.98] sm:text-7xl lg:text-[5.5rem]">
                {t.footer.ctaTitle}
              </h2>
            </Link>
          </div>
          <Magnetic strength={0.35}>
            <Link
              href="/contacto"
              aria-label={t.footer.ctaButton}
              className="group relative flex size-36 shrink-0 flex-col items-center justify-center gap-2 rounded-full bg-accent text-canvas shadow-[0_0_80px_-10px_rgb(34_211_238/0.6)] transition-transform duration-500 ease-out-expo hover:scale-105 sm:size-44"
            >
              <ArrowUpRight className="size-8 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
              <span className="px-4 text-center text-sm font-semibold leading-tight">{t.footer.ctaButton}</span>
            </Link>
          </Magnetic>
        </Reveal>
      </div>

      <div className="container-page grid gap-12 border-t border-line py-16 md:grid-cols-12">
        <div className="flex flex-col gap-5 md:col-span-5">
          <MantaLogo />
          <p className="max-w-sm leading-relaxed text-muted">{t.footer.description}</p>
          <p className="flex items-start gap-2.5 text-sm text-muted">
            <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
            <span>
              <span className="text-fg">{siteConfig.location.city}</span>
              <span className="text-subtle"> — {t.footer.locationNote}</span>
            </span>
          </p>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-[0.7rem] text-muted">
            <span className="size-1.5 rounded-full bg-success shadow-[0_0_8px_rgb(52_211_153/0.9)]" />
            {t.common.available}
          </span>
        </div>

        <nav aria-label={t.footer.navigation} className="md:col-span-2">
          <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.16em] text-subtle">{t.footer.navigation}</h3>
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-muted transition-colors hover:text-fg">
                  {t.nav[link.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.16em] text-subtle">{t.footer.contact}</h3>
          <ul className="flex flex-col gap-3">
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2.5 text-muted transition-colors hover:text-fg"
              >
                <Mail className="size-4 text-accent" />
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink(l(siteConfig.whatsapp.message))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-muted transition-colors hover:text-fg"
              >
                <WhatsAppIcon className="size-4 text-whatsapp" />
                {siteConfig.whatsapp.display}
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.16em] text-subtle">{t.footer.social}</h3>
          <ul className="grid w-fit grid-cols-3 gap-2">
            {socialOrder.map((id) => {
              const { Icon, label } = socialMeta[id];
              return (
                <li key={id}>
                  <a
                    href={siteConfig.socials[id]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-11 items-center justify-center rounded-xl border border-line bg-white/[0.02] text-muted transition-[color,border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={whatsappLink(l(siteConfig.whatsapp.message))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex size-11 items-center justify-center rounded-xl border border-line bg-white/[0.02] text-muted transition-[color,border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-whatsapp/40 hover:bg-whatsapp/10 hover:text-whatsapp"
              >
                <WhatsAppIcon className="size-[18px]" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-page flex flex-col gap-4 border-t border-line py-8 text-sm text-subtle md:flex-row md:items-center md:justify-between">
        <p>
          © {year ? `${year} ` : ""}
          {siteConfig.name}. {t.footer.rights}
        </p>
        <p className="font-mono text-xs">{t.footer.madeIn}</p>
        <button
          type="button"
          onClick={scrollTop}
          className="group inline-flex w-fit items-center gap-2 text-muted transition-colors hover:text-fg"
        >
          {t.footer.backToTop}
          <span className="flex size-8 items-center justify-center rounded-full border border-line transition-colors group-hover:border-accent/50 group-hover:text-accent">
            <ArrowUp className="size-4" />
          </span>
        </button>
      </div>

      {/* Marca de agua tipográfica */}
      <div
        aria-hidden
        className="pointer-events-none -mb-[4.5vw] select-none text-center font-display text-[24vw] font-bold leading-[0.8] tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.07)]"
      >
        MANTA
      </div>
    </footer>
  );
}
