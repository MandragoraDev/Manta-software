"use client";

import { MotionConfig } from "framer-motion";
import { useEffect } from "react";
import { ReactLenis } from "lenis/react";
import type { LenisOptions } from "lenis";
import { I18nProvider } from "@/i18n/provider";

/**
 * Lenis: scroll suave tipo Apple en desktop. En táctil se mantiene el scroll
 * nativo; con `prefers-reduced-motion` Lenis desactiva el suavizado solo.
 */
const lenisOptions: LenisOptions = {
  lerp: 0.1,
  smoothWheel: true,
  anchors: true,
  stopInertiaOnNavigate: true,
};

export function Providers({ children }: { children: React.ReactNode }) {
  // Marca la hidratación: desactiva la red de seguridad de `[data-reveal]`.
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-hydrated", "");
    root.removeAttribute("data-reveal-fallback");
  }, []);

  return (
    <I18nProvider>
      <MotionConfig reducedMotion="user">
        <ReactLenis root options={lenisOptions}>
          {children}
        </ReactLenis>
      </MotionConfig>
    </I18nProvider>
  );
}
