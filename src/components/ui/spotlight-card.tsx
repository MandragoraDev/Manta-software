"use client";

import { animate, motion, useMotionValue } from "framer-motion";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const GLOW_SIZE = 460;

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** Color del haz de luz (rgb separado por espacios). */
  glow?: string;
  /** Fuerza del brillo interior (0–1). */
  intensity?: number;
};

/**
 * Tarjeta con efecto "spotlight": un haz radial sigue al cursor iluminando el
 * borde y el interior. Solo se animan `transform` y `opacity` (60 fps): el
 * gradiente es un elemento que se desplaza, no un repintado de fondo.
 */
export function SpotlightCard({
  children,
  className,
  innerClassName,
  glow = "34 211 238",
  intensity = 0.1,
}: SpotlightCardProps) {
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
        if (event.pointerType === "mouse") animate(opacity, 1, { duration: 0.35 });
      }}
      onPointerLeave={() => animate(opacity, 0, { duration: 0.5 })}
      className={cn("group/spot relative isolate overflow-hidden rounded-3xl bg-white/[0.07] p-px", className)}
    >
      {/* Luz del borde */}
      <motion.div
        aria-hidden
        style={{
          ...glowStyle,
          background: `radial-gradient(circle at center, rgb(${glow} / 0.55), transparent 62%)`,
        }}
        className="pointer-events-none absolute left-0 top-0 -z-10 rounded-full"
      />
      <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-surface/[0.94]">
        {/* Luz interior */}
        <motion.div
          aria-hidden
          style={{
            ...glowStyle,
            background: `radial-gradient(circle at center, rgb(${glow} / ${intensity}), transparent 65%)`,
          }}
          className="pointer-events-none absolute left-0 top-0 rounded-full"
        />
        {/* `innerClassName` se aplica al contenedor directo de los hijos (layout, padding…) */}
        <div className={cn("relative h-full", innerClassName)}>{children}</div>
      </div>
    </div>
  );
}
