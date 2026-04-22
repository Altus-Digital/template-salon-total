import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useReveal } from "@/hooks/useReveal";

/**
 * Aliados y certificaciones (reemplaza "Insurances" del taller).
 */
export function Partners() {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const { partners } = siteConfig;
  if (!partners.length) return null;

  return (
    <section className="py-20 bg-surface">
      <div ref={ref} className={`max-w-6xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 bg-brand/5 text-brand text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Aliados y certificaciones
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
            Con quién trabajamos
          </h2>
          <p className="text-ink-muted">
            Productores locales, certificaciones de higiene y cooperativas que hacen posible nuestra cocina.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {partners.map((p) => (
            <div
              key={p.name}
              className="card-lift bg-white border border-slate-200 rounded-2xl p-5 flex gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-brand/10 text-brand flex items-center justify-center flex-shrink-0">
                <Icon name="check" className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display font-semibold text-ink mb-0.5">{p.name}</p>
                {p.description && <p className="text-xs text-ink-muted leading-relaxed">{p.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
