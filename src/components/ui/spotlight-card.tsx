"use client";

import { animate, motion, useMotionValue } from "framer-motion";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const GLOW_SIZE = 520;

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Fuerza de la luz interior (0–1). Muy baja: es un matiz, no un brillo. */
  intensity?: number;
};

/**
 * Tarjeta con una luz tenue que sigue al cursor sobre el borde y el interior.
 * Neutra (blanco a muy baja opacidad) para mantener la sobriedad. Solo se
 * animan `transform` y `opacity`: la luz es un elemento que se desplaza.
 */
export function SpotlightCard({ children, className, innerClassName, intensity = 0.035 }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-GLOW_SIZE);
  const y = useMotionValue(-GLOW_SIZE);
  const opacity = useMotionValue(0);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(event.clientX - rect.left - GLOW_SIZE / 2);
    y.set(event.clientY - rect.top - GLOW_SIZE / 2);
  };

  const glowStyle = { width: GLOW_SIZE, height: GLOW_SIZE, x, y, opacity };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") animate(opacity, 1, { duration: 0.5 });
      }}
      onPointerLeave={() => animate(opacity, 0, { duration: 0.7 })}
      className={cn("relative isolate overflow-hidden rounded-2xl bg-line p-px", className)}
    >
      {/* Luz del borde */}
      <motion.div
        aria-hidden
        style={{
          ...glowStyle,
          background: "radial-gradient(circle at center, rgb(255 255 255 / 0.2), transparent 60%)",
        }}
        className="pointer-events-none absolute left-0 top-0 -z-10 rounded-full"
      />
      <div className="relative h-full overflow-hidden rounded-[calc(1rem-1px)] bg-surface">
        {/* Luz interior */}
        <motion.div
          aria-hidden
          style={{
            ...glowStyle,
            background: `radial-gradient(circle at center, rgb(255 255 255 / ${intensity}), transparent 65%)`,
          }}
          className="pointer-events-none absolute left-0 top-0 rounded-full"
        />
        {/* `innerClassName` se aplica al contenedor directo de los hijos (layout, padding…) */}
        <div className={cn("relative h-full", innerClassName)}>{children}</div>
      </div>
    </div>
  );
}
