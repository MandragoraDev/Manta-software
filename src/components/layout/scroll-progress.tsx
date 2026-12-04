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
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-accent shadow-[0_0_12px_rgb(34_211_238/0.8)]"
    />
  );
}
