import { Link } from "react-router-dom";
import { siteConfig } from "@/site.config";
import { Stats } from "@/components/Stats";
import { Timeline } from "@/components/Timeline";
import { WhyUs } from "@/components/WhyUs";
import { Gallery } from "@/components/Gallery";
import { Philosophy } from "@/components/Philosophy";
import { Awards } from "@/components/Awards";
import { Partners } from "@/components/Partners";
import { GoogleReviewsBadge } from "@/components/GoogleReviewsBadge";
import { Icon } from "@/components/Icon";

export function AboutPage() {
  const { business, chef } = siteConfig;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white py-24">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/25 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block px-3 py-1 bg-accent/15 text-accent text-xs font-semibold rounded-full border border-accent/30 mb-5 uppercase tracking-wider">
            Sobre nosotros
          </span>
          <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-5 tracking-tightest">
            {business.yearsExperience ?? 15} años cocinando Yucatán con alma
          </h1>
          <p className="text-slate-200 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            {business.shortDescription}
          </p>
          <div className="flex justify-center">
            <GoogleReviewsBadge />
          </div>
        </div>
      </section>

      <Stats />
      <Philosophy />
      <Timeline />

      {/* Chef */}
      {chef && (
        <section className="py-20 bg-surface">
          <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-200 border border-slate-200">
              <img src={chef.photoUrl} alt={chef.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="inline-block px-3 py-1 bg-brand/5 text-brand text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
                Nuestra cocina
              </span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
                {chef.name}
              </h2>
              <p className="text-accent font-semibold mb-4">{chef.title}</p>
              <p className="text-ink-muted leading-relaxed mb-6">{chef.bio}</p>
              <Link
                to="/reservas"
                className="inline-flex items-center gap-2 text-accent font-semibold hover:underline"
              >
                Reserva una mesa con nosotros
                <Icon name="arrow" className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      <WhyUs />
      <Awards />
      <Partners />
      <Gallery />

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4 tracking-tightest">
            Ven a conocernos
          </h2>
          <p className="text-slate-200 mb-8">
            Queremos ser tu restaurante favorito de Mérida. Reserva tu mesa y disfruta la experiencia.
          </p>
          <Link
            to="/reservas"
            className="btn-magnetic inline-flex items-center gap-2 px-8 py-4 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30"
          >
            Reservar mesa
            <Icon name="arrow" className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
