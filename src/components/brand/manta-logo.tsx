import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { MantaMark } from "./manta-mark";

type MantaLogoProps = {
  className?: string;
  /** Solo el isotipo (sin texto). */
  markOnly?: boolean;
};

/**
 * Logo de Manta Software.
 * Para usar el SVG final: colócalo en /public/logo.svg y define
 * `siteConfig.brand.logoSrc = "/logo.svg"`. No hace falta tocar componentes.
 */
export function MantaLogo({ className, markOnly = false }: MantaLogoProps) {
  const { logoSrc, logoWidth, logoHeight } = siteConfig.brand;

  if (logoSrc && !markOnly) {
    return (
      <Image
        src={logoSrc}
        alt={siteConfig.name}
        width={logoWidth}
        height={logoHeight}
        priority
        className={cn("h-9 w-auto", className)}
      />
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <MantaMark strokeWidth={48} className="h-7 w-auto shrink-0 text-accent" />
      {markOnly ? (
        <span className="sr-only">{siteConfig.name}</span>
      ) : (
        <span className="flex flex-col items-start leading-none">
          <span className="font-sans text-[1rem] font-semibold tracking-[0.14em] text-fg">MANTA</span>
          <span className="mt-[4px] pl-px text-[0.5rem] font-normal tracking-[0.42em] text-muted">software</span>
        </span>
      )}
    </span>
  );
}
