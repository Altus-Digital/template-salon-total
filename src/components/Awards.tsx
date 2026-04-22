import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useReveal } from "@/hooks/useReveal";

/**
 * Premios y menciones en prensa (reemplaza "Brands" del taller).
 */
export function Awards() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const { awards } = siteConfig;
  if (!awards.length) return null;

  return (
    <section className="py-20 bg-white border-y border-slate-100">
      <div ref={ref} className={`max-w-6xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 bg-brand/5 text-brand text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Premios y prensa
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
            Reconocimientos
          </h2>
          <p className="text-ink-muted">
            Nos honra que nos hayan elegido para hablar de la cocina yucateca.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {awards.map((a) => (
            <div
              key={a.name}
              className="card-lift bg-surface border border-slate-200 rounded-xl p-5 flex flex-col items-center text-center gap-2 h-32 justify-center"
            >
              <Icon name="award" className="w-6 h-6 text-accent" />
              <p className="text-xs font-semibold text-ink leading-tight">{a.name}</p>
              <p className="text-[11px] text-ink-muted">{a.year}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
