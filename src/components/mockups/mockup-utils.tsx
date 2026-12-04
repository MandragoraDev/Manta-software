import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Curva suave (Catmull-Rom → Bézier) a partir de una serie de valores. */
export function smoothPath(values: number[], width: number, height: number, pad = 8) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const points = values.map((value, i) => [
    (i / (values.length - 1)) * width,
    height - pad - ((value - min) / range) * (height - pad * 2),
  ]);

  let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

/** Cierra una curva hacia la base para rellenar el área bajo la línea. */
export function areaPath(line: string, width: number, height: number) {
  return `${line} L ${width} ${height} L 0 ${height} Z`;
}

/**
 * Código QR decorativo y determinista (no codifica datos reales):
 * patrón pseudoaleatorio con los tres "ojos" de posicionamiento.
 */
function buildQrPath(size = 25, seed = 7) {
  let state = seed;
  const rand = () => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return state / 2147483648;
  };
  const isFinder = (x: number, y: number) => {
    const inBox = (ox: number, oy: number) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7;
    return inBox(0, 0) || inBox(size - 7, 0) || inBox(0, size - 7);
  };
  const finderCell = (x: number, y: number) => {
    const local = (v: number, o: number) => v - o;
    const ox = x >= size - 7 ? size - 7 : 0;
    const oy = y >= size - 7 ? size - 7 : 0;
    const lx = local(x, ox);
    const ly = local(y, oy);
    const ring = lx === 0 || lx === 6 || ly === 0 || ly === 6;
    const core = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
    return ring || core;
  };
  let d = "";
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nearFinder =
        (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8);
      const on = isFinder(x, y) ? finderCell(x, y) : nearFinder ? false : rand() > 0.52;
      if (on) d += `M${x} ${y}h1v1h-1z`;
    }
  }
  return d;
}

export const QR_PATH = buildQrPath();

export function QrCode({ className }: { className?: string }) {
  return (
    <svg viewBox="-1 -1 27 27" className={className} shapeRendering="crispEdges" aria-hidden>
      <rect x="-1" y="-1" width="27" height="27" fill="#fff" />
      <path d={QR_PATH} fill="#0B0F19" />
    </svg>
  );
}

/** Lienzo base para mockups de proyecto (16:10, escala con el contenedor). */
export function MockupFrame({
  accent,
  children,
  className,
}: {
  /** Color de acento en formato "r g b". */
  accent: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("mockup relative aspect-[16/10] w-full select-none overflow-hidden bg-[#0A0E18]", className)}
      style={{ "--pm": accent } as CSSProperties}
    >
      <div className="mockup-root relative h-full w-full" style={{ "--mockup-w": 800 } as CSSProperties}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_15%,rgb(var(--pm)/0.24),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_100%,rgb(99_102_241/0.18),transparent_55%)]" />
        <div className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_75%)]" />
        {children}
      </div>
    </div>
  );
}

/** Barra "esqueleto" para simular texto secundario. */
export function Skel({ className }: { className?: string }) {
  return <span className={cn("block h-2 rounded-full bg-white/10", className)} />;
}
