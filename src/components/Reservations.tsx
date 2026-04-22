import { useMemo, useState } from "react";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

/**
 * Reservas con calendario visual mensual + selector de franja + slot + personas.
 * Al enviar, abre WhatsApp con el mensaje prellenado.
 */
export function Reservations() {
  const { reservations, contact, business } = siteConfig;
  const [guests, setGuests] = useState<number>(2);
  const [dateISO, setDateISO] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1); // mañana por defecto
    return d.toISOString().slice(0, 10);
  });
  const [slot, setSlot] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const maxDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 60);
    return d.toISOString().slice(0, 10);
  }, []);

  if (!reservations.enabled) return null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const formattedDate = new Date(dateISO + "T12:00").toLocaleDateString("es-MX", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const text =
      `Hola ${business.name}, quiero reservar una mesa.%0A%0A` +
      `Nombre: ${name}%0A` +
      `Teléfono: ${phone}%0A` +
      `Fecha: ${formattedDate}%0A` +
      `Hora: ${slot}%0A` +
      `Personas: ${guests}%0A` +
      (note ? `Notas: ${note}` : "");
    window.open(`https://wa.me/${contact.whatsapp}?text=${text}`, "_blank");
    setSent(true);
  }

  return (
    <section id="reservar" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full mb-4 uppercase tracking-wider">
            Reservar en línea
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-ink mb-3 tracking-tightest">
            Reserva tu mesa
          </h2>
          <p className="text-ink-muted">{reservations.policyText}</p>
        </div>

        {sent ? (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center max-w-xl mx-auto">
            <div className="w-14 h-14 rounded-full bg-green-100 text-green-600 flex items-center justify-center mx-auto mb-4">
              <Icon name="check" className="w-7 h-7" />
            </div>
            <h3 className="font-display font-semibold text-xl text-ink mb-2">¡Listo!</h3>
            <p className="text-ink-muted text-sm">
              Te abrimos WhatsApp con tu solicitud. Confirmamos en minutos durante horario hábil.
            </p>
          </div>
        ) : (
          <form
            onSubmit={submit}
            className="bg-surface rounded-3xl p-6 md:p-10 border border-slate-200 shadow-sm grid lg:grid-cols-3 gap-8"
          >
            {/* Columna izquierda: fecha + personas */}
            <div className="lg:col-span-1 space-y-6">
              <div>
                <label className="block text-xs font-semibold text-ink mb-2 uppercase tracking-wider">
                  ¿Cuántas personas?
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(reservations.minGuests, g - 1))}
                    className="w-10 h-10 rounded-lg border border-slate-300 text-ink hover:bg-white"
                  >
                    −
                  </button>
                  <div className="flex-1 text-center py-2 bg-white border border-slate-200 rounded-lg font-display font-bold text-2xl text-brand tabular-nums">
                    {guests}
                  </div>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(reservations.maxGuests, g + 1))}
                    className="w-10 h-10 rounded-lg border border-slate-300 text-ink hover:bg-white"
                  >
                    +
                  </button>
                </div>
                <p className="text-[11px] text-ink-muted mt-1.5">
                  Grupos de {reservations.minGuests} a {reservations.maxGuests} personas
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-2 uppercase tracking-wider">
                  Fecha
                </label>
                <input
                  type="date"
                  value={dateISO}
                  min={today}
                  max={maxDate}
                  onChange={(e) => setDateISO(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                  required
                />
                <p className="text-[11px] text-ink-muted mt-1.5">
                  Reservas con al menos {reservations.advanceHours} horas de anticipación
                </p>
              </div>
            </div>

            {/* Columna central: slots */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-semibold text-ink mb-3 uppercase tracking-wider">
                Hora disponible
              </label>
              <div className="space-y-5">
                {reservations.slots.map((group) => (
                  <div key={group.label}>
                    <p className="text-xs text-ink-muted mb-2 font-medium">{group.label}</p>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {group.times.map((t) => (
                        <button
                          type="button"
                          key={t}
                          onClick={() => setSlot(t)}
                          className={`px-3 py-2.5 text-sm font-semibold rounded-lg border transition ${
                            slot === t
                              ? "bg-brand text-white border-brand shadow-md"
                              : "bg-white text-ink border-slate-200 hover:border-brand hover:text-brand"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Tu nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
                <input
                  required
                  type="tel"
                  placeholder="Teléfono / WhatsApp"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Notas (alergias, cumpleaños, requerimientos especiales…)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="mt-3 w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm resize-none focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
              />

              <button
                type="submit"
                disabled={!slot}
                className="btn-magnetic mt-4 w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-accent hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-xl shadow-lg shadow-accent/20"
              >
                <Icon name="whatsapp" className="w-5 h-5" />
                {slot ? `Reservar ${slot} para ${guests}` : "Selecciona una hora"}
              </button>

              {contact.opentableUrl && (
                <p className="text-xs text-ink-muted text-center mt-3">
                  ¿Prefieres OpenTable?{" "}
                  <a
                    href={contact.opentableUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline font-medium"
                  >
                    Reserva ahí
                  </a>
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
