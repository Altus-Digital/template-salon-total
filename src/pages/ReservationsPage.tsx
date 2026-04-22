import { Reservations } from "@/components/Reservations";
import { ReservationProcess } from "@/components/ReservationProcess";
import { FAQ } from "@/components/FAQ";
import { Location } from "@/components/Location";
import { GoogleReviewsBadge } from "@/components/GoogleReviewsBadge";
import { Icon } from "@/components/Icon";
import { siteConfig } from "@/site.config";

export function ReservationsPage() {
  const { business, contact } = siteConfig;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white py-24">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/25 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block px-3 py-1 bg-accent/15 text-accent text-xs font-semibold rounded-full border border-accent/30 mb-5 uppercase tracking-wider">
            Reservas online
          </span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-5 tracking-tightest">
            Reserva tu mesa en {business.name}
          </h1>
          <p className="text-slate-200 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Elige fecha, hora y número de comensales. Te confirmamos en minutos por WhatsApp.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {contact.opentableUrl && (
              <a
                href={contact.opentableUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-brand font-semibold rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <Icon name="calendar" className="w-4 h-4" />
                Reservar en OpenTable
              </a>
            )}
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30 hover:brightness-110 transition"
            >
              <Icon name="whatsapp" className="w-4 h-4" />
              WhatsApp directo
            </a>
          </div>
          <div className="flex justify-center mt-8">
            <GoogleReviewsBadge />
          </div>
        </div>
      </section>

      <ReservationProcess />
      <Reservations />
      <Location />
      <FAQ />
    </>
  );
}
