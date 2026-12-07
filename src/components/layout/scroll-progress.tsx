"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Línea ultrafina de progreso de lectura en la parte superior. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-px origin-left bg-fg/50"
    />
  );
}
