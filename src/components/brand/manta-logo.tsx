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
      <MantaMark
        strokeWidth={56}
        className="h-7 w-auto shrink-0 text-accent drop-shadow-[0_0_10px_rgb(34_211_238/0.35)]"
      />
      {markOnly ? (
        <span className="sr-only">{siteConfig.name}</span>
      ) : (
        <span className="flex flex-col items-start leading-none">
          <span className="font-display text-[1.06rem] font-bold tracking-[0.04em] text-accent">MANTA</span>
          <span className="mt-[3px] pl-px text-[0.52rem] font-medium tracking-[0.38em] text-fg/85">software</span>
        </span>
      )}
    </span>
  );
}
