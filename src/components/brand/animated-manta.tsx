"use client";

import { motion } from "framer-motion";
import { useId } from "react";
import { cn } from "@/lib/utils";
import { MANTA_PATH, MANTA_VIEWBOX } from "./manta-mark";

type AnimatedMantaProps = {
  className?: string;
  strokeWidth?: number;
  /** Duración del trazado en segundos. */
  duration?: number;
  delay?: number;
  /** "mount": se dibuja al montar. "inView": al entrar en pantalla. */
  trigger?: "mount" | "inView";
  /** Trazo con degradado cian → índigo. */
  gradient?: boolean;
  sharp?: boolean;
};

/** La manta dibujándose a sí misma (animación de `pathLength`). */
export function AnimatedManta({
  className,
  strokeWidth = 18,
  duration = 2.6,
  delay = 0,
  trigger = "mount",
  gradient = false,
  sharp = false,
}: AnimatedMantaProps) {
  const gradientId = `manta-gradient-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const target = { pathLength: 1, opacity: 1 };
  const animationProps =
    trigger === "inView"
      ? { whileInView: target, viewport: { once: true, amount: 0.35 } }
      : { animate: target };

  return (
    <svg viewBox={MANTA_VIEWBOX} fill="none" aria-hidden className={cn("overflow-visible", className)}>
      {gradient ? (
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="794" y2="750" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#67E8F9" />
            <stop offset="0.55" stopColor="#22D3EE" />
            <stop offset="1" stopColor="#6366F1" />
          </linearGradient>
        </defs>
      ) : null}
      <motion.path
        d={MANTA_PATH}
        stroke={gradient ? `url(#${gradientId})` : "currentColor"}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin={sharp ? "miter" : "round"}
        strokeMiterlimit={sharp ? 6 : undefined}
        initial={{ pathLength: 0, opacity: 0 }}
        {...animationProps}
        transition={{
          pathLength: { duration, ease: [0.65, 0, 0.35, 1], delay },
          opacity: { duration: 0.4, delay },
        }}
      />
    </svg>
  );
}
