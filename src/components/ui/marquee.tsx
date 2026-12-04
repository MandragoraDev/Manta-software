import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  /** Duración de una vuelta completa, en segundos. */
  duration?: number;
  /** Espacio entre elementos (clase de Tailwind para gap/padding). */
  gapClassName?: string;
};

/**
 * Cinta infinita con CSS puro (transform). Se pausa al hacer hover y respeta
 * `prefers-reduced-motion`. El contenido se duplica para un bucle sin cortes.
 */
export function Marquee({ children, className, duration = 45, gapClassName = "gap-12 pr-12" }: MarqueeProps) {
  const track = cn(
    "flex shrink-0 items-center animate-marquee group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none",
    gapClassName,
  );
  return (
    <div
      className={cn("group/marquee mask-fade-x flex overflow-hidden", className)}
      style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
    >
      <div className={track}>{children}</div>
      <div className={track} aria-hidden>
        {children}
      </div>
    </div>
  );
}
