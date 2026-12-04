import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/section-heading";

type PageHeaderProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  /** Segunda línea del título con degradado de marca. */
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
    <section className={cn("relative isolate overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-radial-fade absolute inset-0 opacity-60" />
        <div className="absolute left-[30%] top-[-16rem] h-[40rem] w-[60rem] -translate-x-1/2 animate-aurora-a rounded-full bg-[radial-gradient(closest-side,rgb(34_211_238/0.18),transparent)]" />
        <div className="absolute right-[-12rem] top-[-8rem] size-[34rem] animate-aurora-b rounded-full bg-[radial-gradient(closest-side,rgb(99_102_241/0.22),transparent)]" />
        <div className="noise absolute inset-0 opacity-[0.02]" />
      </div>

      <div className={cn("container-page", aside && "grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]")}>
        <div>
          <Eyebrow className="enter-up [--d:0.05s]">{eyebrow}</Eyebrow>
          <h1 className="mt-6 max-w-5xl text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
            <span className="enter-up text-gradient block [--d:0.12s]">{title}</span>
            {accent ? <span className="enter-up text-gradient-accent block [--d:0.22s]">{accent}</span> : null}
          </h1>
          {subtitle ? (
            <p className="enter-up mt-8 max-w-2xl text-lg leading-relaxed text-muted [--d:0.32s] sm:text-xl">{subtitle}</p>
          ) : null}
          {children ? <div className="enter-up mt-10 [--d:0.42s]">{children}</div> : null}
        </div>
        {aside ? <div className="enter-fade [--d:0.3s]">{aside}</div> : null}
      </div>
    </section>
  );
}
