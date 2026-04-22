import { useState } from "react";
import { siteConfig } from "@/site.config";
import { Icon } from "@/components/Icon";
import { useReveal } from "@/hooks/useReveal";

export function CateringPage() {
  const { catering, contact, business } = siteConfig;
  const { ref: bref, inView: bin } = useReveal<HTMLDivElement>();
  const { ref: cref, inView: cin } = useReveal<HTMLDivElement>();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    eventType: "",
    guests: "",
    date: "",
    message: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg =
      `Hola ${business.name}, solicito cotización de catering.%0A%0A` +
      `Nombre: ${form.name}%0A` +
      `Teléfono: ${form.phone}%0A` +
      (form.eventType ? `Tipo de evento: ${form.eventType}%0A` : "") +
      (form.guests ? `Invitados: ${form.guests}%0A` : "") +
      (form.date ? `Fecha tentativa: ${form.date}%0A` : "") +
      `Detalles: ${form.message}`;
    window.open(`https://wa.me/${contact.whatsapp}?text=${msg}`, "_blank");
  }

  const input =
    "w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition";

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white py-28">
        <div className="absolute -top-24 -left-24 w-[480px] h-[480px] bg-accent/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block px-3 py-1 bg-accent/15 text-accent text-xs font-semibold rounded-full border border-accent/30 mb-5 uppercase tracking-wider">
              Catering y eventos
            </span>
            <h1 className="font-display font-extrabold text-4xl md:text-5xl mb-4 tracking-tightest leading-tight">
              {catering.headline}
            </h1>
            <p className="text-slate-200 text-lg leading-relaxed mb-8">
              {catering.subheadline}
            </p>
            <a
              href="#cotizar"
              className="btn-magnetic inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-white font-semibold rounded-xl shadow-lg shadow-accent/30"
            >
              Cotizar mi evento
              <Icon name="arrow" className="w-4 h-4" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 border border-white/20 rounded-2xl p-5 backdrop-blur">
              <div className="font-display font-bold text-3xl mb-1">120+</div>
              <p className="text-sm text-slate-200">Eventos al año</p>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-2xl p-5 backdrop-blur">
              <div className="font-display font-bold text-3xl mb-1">400</div>
              <p className="text-sm text-slate-200">Invitados máx</p>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-2xl p-5 backdrop-blur">
              <div className="font-display font-bold text-3xl mb-1">15</div>
              <p className="text-sm text-slate-200">Años de experiencia</p>
            </div>
            <div className="bg-white/10 border border-white/20 rounded-2xl p-5 backdrop-blur">
              <div className="font-display font-bold text-3xl mb-1">4.9</div>
              <p className="text-sm text-slate-200">Estrellas Google</p>
            </div>
          </div>
        </div>
      </section>

      {/* Event types */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 bg-brand/5 text-brand text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
              Tipos de evento
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
              Para cada ocasión, una experiencia
            </h2>
            <p className="text-ink-muted">
              Adaptamos la cocina yucateca al formato que necesites. Desde taquizas hasta banquetes de boda.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {catering.eventTypes.map((et) => (
              <div
                key={et.name}
                className="card-lift bg-surface border border-slate-200 rounded-2xl p-6 hover:border-slate-300 hover:shadow-lg transition"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <Icon name={et.icon} className="w-6 h-6" />
                </div>
                <h3 className="font-display font-semibold text-lg text-ink mb-2">{et.name}</h3>
                <p className="text-sm text-ink-muted leading-relaxed mb-4">{et.description}</p>
                <div className="space-y-1 pt-4 border-t border-slate-200">
                  <p className="text-xs text-ink-muted">
                    <span className="font-semibold text-ink">Capacidad:</span> {et.capacity}
                  </p>
                  {et.priceFrom && (
                    <p className="text-xs text-ink-muted">
                      <span className="font-semibold text-ink">Desde:</span>{" "}
                      <span className="text-accent font-bold">{et.priceFrom}</span>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-surface">
        <div ref={bref} className={`max-w-5xl mx-auto px-6 reveal ${bin ? "reveal-in" : ""}`}>
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
              Por qué contratarnos
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {catering.benefits.map((b) => (
              <div
                key={b.title}
                className="flex gap-4 bg-white border border-slate-200 rounded-2xl p-6"
              >
                <div className="w-10 h-10 shrink-0 rounded-lg bg-accent/10 text-accent flex items-center justify-center">
                  <Icon name={b.icon} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-ink mb-1">{b.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cases */}
      <section className="py-20 bg-white">
        <div ref={cref} className={`max-w-6xl mx-auto px-6 reveal ${cin ? "reveal-in" : ""}`}>
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 bg-brand/5 text-brand text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
              Casos recientes
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
              Algunos eventos que hemos hecho posibles
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {catering.cases.map((c) => (
              <div
                key={c.client}
                className="bg-surface border border-slate-200 rounded-2xl p-7"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-ink-muted uppercase tracking-wider font-semibold">
                    {c.event}
                  </span>
                  <span className="px-2 py-0.5 bg-accent/10 text-accent rounded-full text-xs font-semibold">
                    {c.guests} invitados
                  </span>
                </div>
                <p className="text-ink leading-relaxed mb-4 italic">“{c.testimonial}”</p>
                <p className="text-sm font-semibold text-ink">— {c.client}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote form */}
      <section id="cotizar" className="py-24 bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
              Cotizar
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4 tracking-tightest">
              Platícanos tu evento
            </h2>
            <p className="text-slate-200 mb-8 leading-relaxed">
              Respondemos en minutos con una propuesta preliminar. Luego agendamos una prueba de menú
              sin costo en el restaurante.
            </p>
            <div className="space-y-3">
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-100 hover:text-white"
              >
                <Icon name="whatsapp" className="w-5 h-5 text-accent" />
                {contact.whatsappDisplay}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 text-slate-100 hover:text-white"
              >
                <Icon name="mail" className="w-5 h-5 text-accent" />
                {contact.email}
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white text-ink rounded-2xl p-7 shadow-2xl shadow-black/30 space-y-3"
          >
            <input
              required
              placeholder="Tu nombre"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={input}
            />
            <input
              required
              placeholder="Teléfono / WhatsApp"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className={input}
            />
            <select
              value={form.eventType}
              onChange={(e) => setForm({ ...form, eventType: e.target.value })}
              className={input}
            >
              <option value="">Tipo de evento (opcional)</option>
              {catering.eventTypes.map((et) => (
                <option key={et.name} value={et.name}>
                  {et.name}
                </option>
              ))}
            </select>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                min={1}
                max={500}
                placeholder="Invitados"
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
                className={input}
              />
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className={input}
              />
            </div>
            <textarea
              required
              placeholder="Cuéntanos del evento: lugar, horario, requerimientos especiales…"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={4}
              className={input + " resize-none"}
            />
            <button
              type="submit"
              className="w-full px-5 py-3.5 bg-accent hover:brightness-110 text-white font-semibold rounded-lg transition inline-flex items-center justify-center gap-2 shadow-lg shadow-accent/30"
            >
              <Icon name="whatsapp" className="w-5 h-5" />
              Enviar cotización por WhatsApp
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
