import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-subtle",
        className,
      )}
    >
      <span aria-hidden className="h-px w-5 bg-accent/60" />
      {children}
    </span>
  );
}

type SectionHeadingProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  /** Segunda voz del título (serif itálica, tono apagado). */
  accent?: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
  /** Nivel del encabezado (h1 en cabeceras de página). */
  as?: "h1" | "h2";
  size?: "md" | "lg";
};

export function SectionHeading({
  eyebrow,
  title,
  accent,
  subtitle,
  align = "left",
  className,
  as: Heading = "h2",
  size = "md",
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("flex flex-col gap-6", align === "center" && "items-center text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Heading
        className={cn(
          "leading-[1.04] text-fg",
          size === "lg" ? "text-5xl sm:text-6xl lg:text-7xl" : "text-[2.6rem] sm:text-5xl lg:text-[3.6rem]",
          align === "center" ? "max-w-4xl" : "max-w-3xl",
        )}
      >
        {title}
        {accent ? <span className="text-quiet"> {accent}</span> : null}
      </Heading>
      {subtitle ? <p className="max-w-xl text-base leading-relaxed text-muted sm:text-[1.05rem]">{subtitle}</p> : null}
    </Reveal>
  );
}
