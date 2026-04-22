import { siteConfig } from "@/site.config";
import { useReveal } from "@/hooks/useReveal";

/**
 * Historia del restaurante (timeline).
 */
export function Timeline() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const { timeline } = siteConfig;
  if (!timeline.length) return null;

  return (
    <section className="py-24 bg-white">
      <div ref={ref} className={`max-w-4xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Nuestra historia
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
            15 años en la mesa de Mérida
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/0 via-accent/40 to-accent/0 md:-translate-x-1/2" />

          <div className="space-y-10">
            {timeline.map((ev, i) => {
              const alignRight = i % 2 === 1;
              return (
                <div
                  key={ev.year}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    alignRight ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  <div className="absolute left-4 md:left-1/2 w-3.5 h-3.5 rounded-full bg-accent ring-4 ring-white md:-translate-x-1/2 z-10 mt-2" />
                  <div className="hidden md:block md:w-1/2" />
                  <div className={`pl-12 md:pl-0 md:w-1/2 ${alignRight ? "md:pr-16" : "md:pl-16"}`}>
                    <div className="card-lift bg-surface border border-slate-200 rounded-2xl p-5 hover:border-accent/40 hover:shadow-md">
                      <span className="inline-block px-2.5 py-0.5 bg-accent text-white text-xs font-bold rounded-full mb-2">
                        {ev.year}
                      </span>
                      <h3 className="font-display font-semibold text-lg text-ink mb-1.5">{ev.title}</h3>
                      <p className="text-sm text-ink-muted leading-relaxed">{ev.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
