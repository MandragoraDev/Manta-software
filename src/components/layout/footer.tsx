"use client";

import { useLenis } from "lenis/react";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { navLinks, siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/provider";
import { whatsappLink } from "@/lib/whatsapp";
import { MantaLogo } from "@/components/brand/manta-logo";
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
      <div className="container-page grid gap-12 py-20 md:grid-cols-12">
        <div className="flex flex-col gap-5 md:col-span-5">
          <MantaLogo />
          <p className="max-w-sm leading-relaxed text-muted">{t.footer.description}</p>
          <p className="flex items-start gap-2.5 text-sm text-muted">
            <MapPin className="mt-0.5 size-4 shrink-0 text-subtle" />
            <span>
              <span className="text-fg">{siteConfig.location.city}</span>
              <span className="text-subtle"> — {t.footer.locationNote}</span>
            </span>
          </p>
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
                <Mail className="size-4 text-subtle" />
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
                <WhatsAppIcon className="size-4 text-subtle" />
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
                    className="flex size-10 items-center justify-center rounded-lg border border-line text-subtle transition-[color,border-color] duration-300 hover:border-white/20 hover:text-fg"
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
                className="flex size-10 items-center justify-center rounded-lg border border-line text-subtle transition-[color,border-color] duration-300 hover:border-white/20 hover:text-fg"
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
        <button
          type="button"
          onClick={scrollTop}
          className="group inline-flex w-fit items-center gap-2 text-muted transition-colors hover:text-fg"
        >
          {t.footer.backToTop}
          <span className="flex size-8 items-center justify-center rounded-full border border-line transition-colors group-hover:border-white/25 group-hover:text-fg">
            <ArrowUp className="size-4" />
          </span>
        </button>
      </div>

      {/* Marca de agua tipográfica */}
      <div
        aria-hidden
        className="pointer-events-none -mb-[4.5vw] select-none text-center font-display text-[22vw] leading-[0.78] tracking-[0.04em] text-transparent [-webkit-text-stroke:1px_rgb(236_234_229/0.06)]"
      >
        MANTA
      </div>
    </footer>
  );
}
