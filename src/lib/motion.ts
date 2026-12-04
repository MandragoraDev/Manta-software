import type { Transition, Variants } from "framer-motion";

/** Curva principal de la marca: salida rápida, aterrizaje suave. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const revealTransition: Transition = { duration: 0.9, ease: EASE_OUT };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: revealTransition },
};

export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: stagger, delayChildren } },
});

export const viewportOnce = { once: true, amount: 0.2 } as const;
