import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { siteConfig } from "@/site.config";
import { Icon } from "@/components/Icon";
import { useReveal } from "@/hooks/useReveal";

export function MenuCategoryLandingPage() {
  const { slug } = useParams();
  const category = siteConfig.menu.find((c) => c.slug === slug);
  const { ref, inView } = useReveal<HTMLDivElement>();

  useEffect(() => {
    if (!category) return;
    document.title = category.metaTitle;
    setMeta("description", category.metaDescription);
    return () => {
      document.title = `${siteConfig.business.name} — ${siteConfig.business.tagline}`;
    };
  }, [category]);

  if (!category) return <Navigate to="/menu" replace />;

  const related = siteConfig.menu.filter((c) => category.relatedSlugs?.includes(c.slug));

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <img
          src={category.heroImage}
          alt={category.title}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-900/60" />
        <div className="relative max-w-4xl mx-auto px-6 py-28 text-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white text-sm mb-6 transition-colors"
          >
            <Icon name="arrow" className="w-3.5 h-3.5 rotate-180" />
            Volver al menú
          </Link>
          <span className="inline-block px-3 py-1 bg-accent/15 text-accent text-xs font-semibold rounded-full border border-accent/30 mb-5 uppercase tracking-wider">
            {category.title}
          </span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4 tracking-tightest">
            {category.heroHeadline}
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            {category.metaDescription}
          </p>
        </div>
      </section>

      {/* SEO content */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="prose-like space-y-5">
            {category.seoContent.split("\n\n").map((para, i) => (
              <p key={i} className="text-ink leading-relaxed text-base md:text-lg">
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Items */}
      <section className="py-16 bg-surface">
        <div ref={ref} className={`max-w-5xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-2 tracking-tightest">
              Platillos en esta sección
            </h2>
            <p className="text-ink-muted text-sm">
              Precios por orden individual. Los precios pueden variar por temporada.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {category.items.map((item) => (
              <div
                key={item.name}
                className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-4 mb-1">
                  <h3 className="font-display font-semibold text-ink">{item.name}</h3>
                  <span className="text-accent font-bold whitespace-nowrap">{item.price}</span>
                </div>
                <p className="text-sm text-ink-muted leading-relaxed mb-2">
                  {item.description}
                </p>
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 bg-accent/10 text-accent rounded-full text-[10px] font-semibold uppercase tracking-wider"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                {item.allergens && item.allergens.length > 0 && (
                  <p className="text-[11px] text-ink-muted mt-2">
                    Contiene: {item.allergens.join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-6">
            <h3 className="font-display font-bold text-2xl text-ink mb-6 text-center tracking-tightest">
              También te podría gustar
            </h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/menu/${r.slug}`}
                  className="card-lift group block bg-surface border border-slate-200 rounded-xl p-5 hover:border-accent transition"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-3">
                    <Icon name={r.icon} className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-semibold text-ink mb-1 group-hover:text-accent transition">
                    {r.title}
                  </h4>
                  <p className="text-xs text-ink-muted line-clamp-2">{r.metaDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4 tracking-tightest">
            ¿Lista para probarlo?
          </h2>
          <p className="text-slate-200 mb-8">
            Reserva tu mesa online o escríbenos por WhatsApp. Te atendemos en minutos.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/reservas"
              className="btn-magnetic inline-flex items-center gap-2 px-8 py-4 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30"
            >
              Reservar mesa
              <Icon name="arrow" className="w-4 h-4" />
            </Link>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-magnetic inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-xl backdrop-blur"
            >
              <Icon name="whatsapp" className="w-4 h-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function setMeta(name: string, content: string) {
  const selector = `meta[name="${name}"]`;
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}
