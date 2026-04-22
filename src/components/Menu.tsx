import { Link } from "react-router-dom";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useReveal } from "@/hooks/useReveal";

const tagStyles: Record<string, string> = {
  popular: "bg-accent/15 text-accent border-accent/30",
  nuevo: "bg-blue-100 text-blue-700 border-blue-200",
  vegetariano: "bg-green-100 text-green-700 border-green-200",
  vegano: "bg-emerald-100 text-emerald-700 border-emerald-200",
  "sin-gluten": "bg-amber-100 text-amber-700 border-amber-200",
  picante: "bg-red-100 text-red-700 border-red-200",
  chef: "bg-brand/10 text-brand border-brand/20",
};

const tagLabels: Record<string, string> = {
  popular: "★ Popular",
  nuevo: "Nuevo",
  vegetariano: "Veg",
  vegano: "Vegano",
  "sin-gluten": "Sin gluten",
  picante: "Picante",
  chef: "Chef",
};

/**
 * Sección Menú: muestra todas las categorías.
 * Si `preview` es true → muestra solo primeras 3 categorías + CTA al menú completo.
 */
export function Menu({ preview = false }: { preview?: boolean }) {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const { menu, contact } = siteConfig;
  const list = preview ? menu.slice(0, 3) : menu;

  return (
    <section id="menu" className="py-24 bg-surface">
      <div ref={ref} className={`max-w-5xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 bg-brand/5 text-brand text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Nuestro menú
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
            Lo que vas a probar
          </h2>
          <p className="text-ink-muted">
            Menú elaborado con ingredientes locales y recetas tradicionales. Precios en MXN.
          </p>
        </div>

        <div className="space-y-12">
          {list.map((cat) => (
            <div key={cat.slug}>
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-slate-200">
                <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                  <Icon name={cat.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-2xl text-ink tracking-tightest flex-1">
                  {cat.title}
                </h3>
                <Link
                  to={`/menu/${cat.slug}`}
                  className="text-xs font-semibold text-accent hover:underline uppercase tracking-wider"
                >
                  Ver todos →
                </Link>
              </div>
              <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                {cat.items.slice(0, preview ? 4 : cat.items.length).map((item) => (
                  <div key={item.name} className="card-lift">
                    <div className="flex items-baseline gap-3 mb-1">
                      <h4 className="font-display font-semibold text-base text-ink flex-1">
                        {item.name}
                      </h4>
                      <span className="flex-shrink-0 font-display font-bold text-ink tabular-nums">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-sm text-ink-muted leading-relaxed mb-2">{item.description}</p>
                    {item.tags && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className={`inline-block px-2 py-0.5 text-[10px] font-semibold rounded-full border uppercase tracking-wider ${
                              tagStyles[t] || "bg-slate-100 text-slate-600 border-slate-200"
                            }`}
                          >
                            {tagLabels[t] || t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          {preview && (
            <Link
              to="/menu"
              className="btn-magnetic inline-flex items-center gap-2 px-6 py-3.5 bg-brand text-white font-semibold rounded-xl shadow-md"
            >
              Ver menú completo
              <Icon name="arrow" className="w-4 h-4" />
            </Link>
          )}
          <a
            href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hola, me gustaría hacer una reserva.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-magnetic inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30"
          >
            <Icon name="calendar" className="w-5 h-5" />
            Reservar mesa
          </a>
          {contact.menuPdfUrl && (
            <a
              href={contact.menuPdfUrl}
              download
              className="btn-magnetic inline-flex items-center gap-2 px-6 py-3.5 bg-white border border-slate-300 text-ink font-semibold rounded-xl"
            >
              <Icon name="download" className="w-5 h-5" />
              Carta PDF
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
