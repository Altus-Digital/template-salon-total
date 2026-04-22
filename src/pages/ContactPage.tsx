import { Contact } from "@/components/Contact";
import { Location } from "@/components/Location";
import { GoogleReviewsBadge } from "@/components/GoogleReviewsBadge";
import { siteConfig } from "@/site.config";
import { Icon } from "@/components/Icon";

export function ContactPage() {
  const { contact, hours } = siteConfig;

  return (
    <>
      <section className="bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block px-3 py-1 bg-accent/15 text-accent text-xs font-semibold rounded-full border border-accent/30 mb-5 uppercase tracking-wider">
            Contacto
          </span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4 tracking-tightest">
            Hablemos
          </h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto mb-8">
            Reservas, catering, eventos privados y prensa. Respondemos en minutos durante horario hábil.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-magnetic inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30"
            >
              <Icon name="whatsapp" className="w-4 h-4" />
              WhatsApp
            </a>
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="btn-magnetic inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-xl backdrop-blur"
            >
              <Icon name="phone" className="w-4 h-4" />
              {contact.phone}
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          <div className="card-lift bg-surface border border-slate-200 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-3">
              <Icon name="map" className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-ink mb-1">Dirección</h3>
            <p className="text-sm text-ink-muted leading-relaxed">{contact.address}</p>
          </div>
          <div className="card-lift bg-surface border border-slate-200 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-3">
              <Icon name="clock" className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-ink mb-1">Horarios</h3>
            <ul className="space-y-0.5 text-sm text-ink-muted">
              {hours.map((h) => (
                <li key={h.label}>
                  <span className="font-medium text-ink">{h.label}:</span> {h.hours}
                </li>
              ))}
            </ul>
          </div>
          <div className="card-lift bg-surface border border-slate-200 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-3">
              <Icon name="star" className="w-5 h-5" />
            </div>
            <h3 className="font-display font-semibold text-ink mb-3">Reseñas</h3>
            <GoogleReviewsBadge />
          </div>
        </div>
      </section>

      <Contact />
      <Location />
    </>
  );
}
