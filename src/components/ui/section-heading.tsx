import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 font-mono text-[0.72rem] font-medium uppercase tracking-[0.18em] text-accent",
        className,
      )}
    >
      <span aria-hidden className="h-px w-6 bg-gradient-to-r from-transparent to-accent" />
      {children}
    </span>
  );
}

type SectionHeadingProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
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
  subtitle,
  align = "left",
  className,
  as: Heading = "h2",
  size = "md",
}: SectionHeadingProps) {
  return (
    <Reveal className={cn("flex flex-col gap-5", align === "center" && "items-center text-center", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Heading
        className={cn(
          "text-gradient font-semibold leading-[1.02]",
          size === "lg" ? "text-5xl sm:text-6xl lg:text-7xl" : "text-4xl sm:text-5xl lg:text-[3.5rem]",
          align === "center" ? "max-w-4xl" : "max-w-3xl",
        )}
      >
        {title}
      </Heading>
      {subtitle ? (
        <p className={cn("max-w-2xl text-base leading-relaxed text-muted sm:text-lg")}>{subtitle}</p>
      ) : null}
    </Reveal>
  );
}
