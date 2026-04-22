import { useState } from "react";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

export function Contact() {
  const { contact, business } = siteConfig;
  const [form, setForm] = useState({ name: "", phone: "", guests: "", date: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const msg =
      `Hola ${business.name}, me interesa contactarlos.%0A%0A` +
      `Nombre: ${form.name}%0A` +
      `Teléfono: ${form.phone}%0A` +
      (form.guests ? `Personas: ${form.guests}%0A` : "") +
      (form.date ? `Fecha tentativa: ${form.date}%0A` : "") +
      `Mensaje: ${form.message}`;
    window.open(`https://wa.me/${contact.whatsapp}?text=${msg}`, "_blank");
  }

  const input =
    "w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition";

  return (
    <section id="contacto" className="py-24 bg-gradient-to-br from-brand-dark via-brand to-brand-light text-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
              Contáctanos
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl mb-4 tracking-tightest">
              Escríbenos y reservamos contigo
            </h2>
            <p className="text-slate-200 leading-relaxed mb-8">
              Reservas, catering, eventos privados, prensa. Respondemos en minutos durante horario hábil.
            </p>

            <div className="space-y-4">
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition"
              >
                <div className="w-11 h-11 rounded-lg bg-accent text-white flex items-center justify-center">
                  <Icon name="whatsapp" className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-300 uppercase tracking-wider">WhatsApp directo</p>
                  <p className="font-semibold">{contact.whatsappDisplay}</p>
                </div>
              </a>
              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition"
              >
                <div className="w-11 h-11 rounded-lg bg-white/10 text-white flex items-center justify-center">
                  <Icon name="phone" className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-300 uppercase tracking-wider">Llámanos</p>
                  <p className="font-semibold">{contact.phone}</p>
                </div>
              </a>
              {contact.opentableUrl && (
                <a
                  href={contact.opentableUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition"
                >
                  <div className="w-11 h-11 rounded-lg bg-white/10 text-white flex items-center justify-center">
                    <Icon name="calendar" className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-300 uppercase tracking-wider">Reserva</p>
                    <p className="font-semibold">OpenTable</p>
                  </div>
                </a>
              )}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-white text-ink rounded-2xl p-7 shadow-2xl shadow-black/30"
          >
            <h3 className="font-display font-bold text-xl mb-5">Envíanos un mensaje</h3>
            <div className="space-y-3">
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
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  min={1}
                  max={200}
                  placeholder="Personas"
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className={input}
                />
                <input
                  type="date"
                  placeholder="Fecha"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className={input}
                />
              </div>
              <textarea
                required
                placeholder="¿En qué te podemos ayudar?"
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
                Enviar por WhatsApp
              </button>
              <p className="text-xs text-ink-muted text-center">
                Te contactamos en minutos durante horario hábil.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
