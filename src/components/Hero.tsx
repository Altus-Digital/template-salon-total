import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { Player } from "@lottiefiles/react-lottie-player";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";
import { useCounter } from "@/hooks/useCounter";

export function Hero() {
  const { business, contact } = siteConfig;
  const years = useCounter(business.yearsExperience ?? 15, 1600);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.7, delay: 0.1 });
      gsap.from(".hero-title", { y: 30, opacity: 0, duration: 0.9, delay: 0.25 });
      gsap.from(".hero-sub", { y: 20, opacity: 0, duration: 0.7, delay: 0.45 });
      gsap.from(".hero-cta > *", { y: 14, opacity: 0, duration: 0.6, delay: 0.6, stagger: 0.1 });
      gsap.from(".hero-image", { scale: 1.08, opacity: 0, duration: 1.2, delay: 0.3, ease: "power2.out" });
      gsap.from(".hero-badge", { y: 20, opacity: 0, duration: 0.6, delay: 0.9 });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white pt-28 pb-20 min-h-[92vh] flex items-center"
    >
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand/50 to-transparent pointer-events-none" />

      {/* Accent glow */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-accent/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Lottie steam animation (small decorative) */}
      <div className="absolute top-20 left-10 w-24 h-24 opacity-40 hidden md:block pointer-events-none">
        <Player
          autoplay
          loop
          src="https://assets4.lottiefiles.com/packages/lf20_4kx2q32n.json"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full">
        <div>
          <span className="hero-eyebrow inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-semibold rounded-full border border-accent/40 mb-5 uppercase tracking-wider">
            {business.cuisineType}
          </span>
          <h1 className="hero-title font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tightest mb-5">
            {business.tagline}
          </h1>
          <p className="hero-sub text-slate-200 text-lg leading-relaxed mb-8 max-w-lg">
            {business.shortDescription}
          </p>

          <div className="hero-cta flex flex-wrap gap-3">
            <Link
              to="/reservas"
              className="btn-magnetic px-6 py-3.5 bg-accent hover:brightness-110 text-white font-semibold rounded-xl inline-flex items-center gap-2 shadow-lg shadow-accent/30"
            >
              <Icon name="calendar" className="w-5 h-5" />
              Reservar mesa
            </Link>
            <Link
              to="/menu"
              className="btn-magnetic px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-xl inline-flex items-center gap-2 backdrop-blur"
            >
              Ver el menú
              <Icon name="arrow" className="w-4 h-4" />
            </Link>
            {contact.menuPdfUrl && (
              <a
                href={contact.menuPdfUrl}
                download
                className="btn-magnetic px-6 py-3.5 bg-transparent border border-white/30 text-white/90 font-semibold rounded-xl inline-flex items-center gap-2"
              >
                <Icon name="download" className="w-4 h-4" />
                Carta PDF
              </a>
            )}
          </div>

          <div className="mt-10 flex items-center gap-8 text-sm">
            <div ref={years.ref}>
              <p className="text-3xl font-display font-bold text-white tabular-nums">{years.value}+</p>
              <p className="text-slate-300 text-xs uppercase tracking-wider">Años de tradición</p>
            </div>
            <div className="h-10 w-px bg-white/15" />
            <div>
              <p className="text-3xl font-display font-bold text-white">{business.priceRange}</p>
              <p className="text-slate-300 text-xs uppercase tracking-wider">Rango de precios</p>
            </div>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="hero-image aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000&q=80"
              alt={business.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="hero-badge absolute -bottom-5 -left-5 bg-white text-brand rounded-xl shadow-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
              <Icon name="star" className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-sm">
                {siteConfig.googleReviews.rating.toFixed(1)} / 5 en Google
              </p>
              <p className="text-xs text-ink-muted">
                {siteConfig.googleReviews.reviewCount.toLocaleString("es-MX")} reseñas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
