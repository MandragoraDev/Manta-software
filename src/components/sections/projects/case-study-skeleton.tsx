/** Placeholder del caso de estudio mientras llega el contenido (navegación instantánea). */
export function CaseStudySkeleton() {
  const bar = "rounded-full bg-white/[0.06] animate-pulse";
  return (
    <section aria-busy="true" className="relative isolate overflow-hidden pt-32 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(ellipse_55%_60%_at_30%_0%,rgb(255_255_255/0.04),transparent)]" />
      </div>
      <div className="container-page">
        <div className={`${bar} h-4 w-36`} />
        <div className={`${bar} mt-10 h-6 w-40`} />
        <div className={`${bar} mt-6 h-16 w-full max-w-xl sm:h-20`} />
        <div className={`${bar} mt-6 h-7 w-full max-w-2xl`} />
        <div className={`${bar} mt-4 h-5 w-full max-w-xl`} />
        <div className="mt-10 flex gap-3">
          <div className={`${bar} h-13 w-44`} />
          <div className={`${bar} h-13 w-52`} />
        </div>
        <div className="mt-14 h-24 animate-pulse rounded-2xl border border-line bg-white/[0.02]" />
        <div className="mt-12 aspect-[16/10] animate-pulse rounded-2xl border border-line bg-white/[0.02]" />
      </div>
    </section>
  );
}
