import { Link } from "react-router-dom";
import { siteConfig } from "@/site.config";
import { Icon } from "@/components/Icon";
import { Menu } from "@/components/Menu";
import { useReveal } from "@/hooks/useReveal";

export function MenuPage() {
  const { menu, contact, business } = siteConfig;
  const { ref, inView } = useReveal<HTMLDivElement>();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white py-24">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/25 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block px-3 py-1 bg-accent/15 text-accent text-xs font-semibold rounded-full border border-accent/30 mb-5 uppercase tracking-wider">
            Carta completa
          </span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-5 tracking-tightest">
            Menú de {business.name}
          </h1>
          <p className="text-slate-200 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            {business.cuisineType}. Recetas tradicionales, ingredientes del mercado Lucas de Gálvez y
            técnicas heredadas de generaciones.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {contact.menuPdfUrl && (
              <a
                href={contact.menuPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-brand font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <Icon name="download" className="w-4 h-4" />
                Descargar carta en PDF
              </a>
            )}
            <Link
              to="/reservas"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30 hover:brightness-110 transition"
            >
              Reservar mesa
              <Icon name="arrow" className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Category cards index */}
      <section className="py-16 bg-surface">
        <div ref={ref} className={`max-w-6xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
              Explora por categoría
            </h2>
            <p className="text-ink-muted">
              Descubre cada sección del menú, con historias, ingredientes y maridajes.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {menu.map((cat) => (
              <Link
                key={cat.slug}
                to={`/menu/${cat.slug}`}
                className="card-lift group block bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:border-slate-300 transition"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <Icon name={cat.icon} className="w-6 h-6" />
                </div>
                <h3 className="font-display font-semibold text-lg text-ink mb-2 group-hover:text-accent transition">
                  {cat.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-3 line-clamp-2">
                  {cat.metaDescription}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  Ver sección <Icon name="arrow" className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Full menu grouped */}
      <Menu />
    </>
  );
}
