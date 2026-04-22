import { useState } from "react";
import { siteConfig } from "@/site.config";
import { Icon } from "@/components/Icon";
import { useReveal } from "@/hooks/useReveal";

export function GalleryPage() {
  const { gallery, business } = siteConfig;
  const [active, setActive] = useState<number | null>(null);
  const { ref, inView } = useReveal<HTMLDivElement>();

  return (
    <>
      <section className="bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block px-3 py-1 bg-accent/15 text-accent text-xs font-semibold rounded-full border border-accent/30 mb-5 uppercase tracking-wider">
            Galería
          </span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4 tracking-tightest">
            El ambiente de {business.name}
          </h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto">
            Nuestra hacienda restaurada, los platillos, el patio, las noches de música y los detalles
            que hacen la experiencia.
          </p>
        </div>
      </section>

      <section className="py-16 bg-surface">
        <div ref={ref} className={`max-w-6xl mx-auto px-6 reveal ${inView ? "reveal-in" : ""}`}>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {gallery.map((src, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                className="group relative aspect-square rounded-xl overflow-hidden bg-slate-200 focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <img
                  src={src}
                  alt={`Galería ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {active !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setActive(null)}
            className="absolute top-5 right-5 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            aria-label="Cerrar"
          >
            <Icon name="close" className="w-6 h-6" />
          </button>
          <img
            src={gallery[active]}
            alt="Ampliada"
            className="max-w-full max-h-[90vh] object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
          {active > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActive(active - 1);
              }}
              className="absolute left-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              aria-label="Anterior"
            >
              <Icon name="arrow" className="w-5 h-5 rotate-180" />
            </button>
          )}
          {active < gallery.length - 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActive(active + 1);
              }}
              className="absolute right-5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              aria-label="Siguiente"
            >
              <Icon name="arrow" className="w-5 h-5" />
            </button>
          )}
        </div>
      )}
    </>
  );
}
