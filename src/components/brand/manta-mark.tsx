import type { SVGProps } from "react";

/**
 * Silueta de la manta trazada a partir del logo oficial como UN solo trazo
 * continuo (gancho pélvico → alas → aletas cefálicas → cola). Al ser un único
 * path abierto se puede animar con `pathLength` para que se "dibuje" sola.
 */
export const MANTA_PATH =
  "M 365 522 C 374 504 379 486 372 475 C 365 465 352 466 343 471 C 330 478 316 474 310 462 C 304 450 309 436 296 424 C 255 388 130 335 26 382 C 50 305 146 198 292 124 C 312 98 320 52 341 46 C 358 42 350 76 350 92 C 350 108 368 112 397 112 C 426 112 444 108 444 92 C 444 76 436 42 453 46 C 474 52 482 98 502 124 C 648 198 744 305 768 382 C 664 335 539 388 498 424 C 485 436 490 450 484 462 C 478 474 464 478 451 471 C 440 465 426 465 418 478 C 410 494 400 512 384 532 C 356 566 324 596 316 632 C 308 668 322 702 352 722";

export const MANTA_VIEWBOX = "0 16 794 734";

type MantaMarkProps = Omit<SVGProps<SVGSVGElement>, "strokeWidth"> & {
  /** Grosor del trazo en unidades del viewBox (~794 de ancho). Más grueso para tamaños pequeños. */
  strokeWidth?: number;
  /** Puntas de las alas afiladas (miter) en lugar de redondeadas. Ideal en tamaños grandes. */
  sharp?: boolean;
  title?: string;
};

export function MantaMark({ strokeWidth = 40, sharp = false, title, ...props }: MantaMarkProps) {
  return (
    <svg
      viewBox={MANTA_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path
        d={MANTA_PATH}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin={sharp ? "miter" : "round"}
        strokeMiterlimit={sharp ? 6 : undefined}
      />
    </svg>
  );
}
