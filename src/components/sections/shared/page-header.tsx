import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/section-heading";

type PageHeaderProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  /** Segunda voz del título (serif itálica, tono apagado). */
  accent?: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  /** Contenido a la derecha en desktop (ej. ilustración). */
  aside?: ReactNode;
  className?: string;
};

/**
 * Cabecera de página interior. Usa animaciones CSS de entrada para que el
 * contenido sobre el pliegue aparezca sin esperar a la hidratación.
 */
export function PageHeader({ eyebrow, title, accent, subtitle, children, aside, className }: PageHeaderProps) {
  return (
    <section className={cn("relative isolate overflow-hidden pb-20 pt-40 sm:pb-28 sm:pt-52", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] bg-[radial-gradient(ellipse_55%_60%_at_30%_0%,rgb(255_255_255/0.04),transparent)]"
      />

      <div className={cn("container-page", aside && "grid items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]")}>
        <div>
          <Eyebrow className="enter-up [--d:0.05s]">{eyebrow}</Eyebrow>
          <h1 className="mt-8 max-w-5xl text-[clamp(3rem,7.4vw,6.25rem)] leading-[0.98] text-fg">
            <span className="enter-up block [--d:0.12s]">{title}</span>
            {accent ? <span className="enter-up text-quiet block [--d:0.22s]">{accent}</span> : null}
          </h1>
          {subtitle ? (
            <p className="enter-up mt-9 max-w-xl text-lg leading-relaxed text-muted [--d:0.32s]">{subtitle}</p>
          ) : null}
          {children ? <div className="enter-up mt-11 [--d:0.42s]">{children}</div> : null}
        </div>
        {aside ? <div className="enter-fade [--d:0.3s]">{aside}</div> : null}
      </div>
    </section>
  );
}
