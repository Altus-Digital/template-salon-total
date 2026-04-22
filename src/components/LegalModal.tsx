import { useEffect } from "react";
import { siteConfig } from "@/site.config";

type Tab = "privacy" | "terms";

export function LegalModal({
  open,
  tab,
  onClose,
  onChangeTab,
}: {
  open: boolean;
  tab: Tab;
  onClose: () => void;
  onChangeTab: (t: Tab) => void;
}) {
  const { business, legal, contact } = siteConfig;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex gap-1">
            <button
              onClick={() => onChangeTab("privacy")}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                tab === "privacy" ? "bg-brand text-white" : "text-ink-muted hover:text-ink"
              }`}
            >
              Aviso de privacidad
            </button>
            <button
              onClick={() => onChangeTab("terms")}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                tab === "terms" ? "bg-brand text-white" : "text-ink-muted hover:text-ink"
              }`}
            >
              Términos y condiciones
            </button>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
            aria-label="Cerrar"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 text-sm text-ink leading-relaxed space-y-4">
          {tab === "privacy" ? (
            <>
              <h2 className="font-display font-bold text-xl text-ink">Aviso de privacidad</h2>
              <p className="text-xs text-ink-muted">
                Última actualización:{" "}
                {new Date().toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" })}
              </p>

              <p>
                <strong>{legal.companyLegalName}</strong>
                {legal.rfc ? ` (RFC ${legal.rfc})` : ""}, con domicilio en {contact.address}, es el responsable
                del tratamiento de sus datos personales conforme a la Ley Federal de Protección de Datos
                Personales en Posesión de los Particulares (LFPDPPP).
              </p>

              <h3 className="font-display font-semibold text-base mt-4">Datos que recabamos</h3>
              <p>
                Nombre, teléfono, correo electrónico, fecha y hora de reserva, número de comensales y
                requerimientos especiales (alergias, ocasión). Los datos se usan únicamente para gestionar
                su reserva, eventos privados o catering contratado.
              </p>

              <h3 className="font-display font-semibold text-base mt-4">Finalidades del tratamiento</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Gestión de reservas y confirmaciones por WhatsApp, correo o teléfono.</li>
                <li>Coordinación de eventos privados, catering y bodas.</li>
                <li>Emisión de facturas y cumplimiento fiscal.</li>
                <li>Envío ocasional de menús de temporada (puede oponerse en cualquier momento).</li>
              </ul>

              <h3 className="font-display font-semibold text-base mt-4">Derechos ARCO</h3>
              <p>
                Usted tiene derecho a <strong>acceder, rectificar, cancelar u oponerse</strong> al tratamiento
                de sus datos. Envíe su solicitud a{" "}
                <a href={`mailto:${legal.privacyContactEmail}`} className="text-accent hover:underline font-medium">
                  {legal.privacyContactEmail}
                </a>
                . Respondemos en máximo 20 días hábiles.
              </p>

              <h3 className="font-display font-semibold text-base mt-4">Cookies</h3>
              <p>
                Este sitio utiliza cookies esenciales para su funcionamiento y, si usted lo acepta, cookies
                analíticas. Puede gestionar su preferencia desde el banner inferior.
              </p>
            </>
          ) : (
            <>
              <h2 className="font-display font-bold text-xl text-ink">Términos y condiciones</h2>
              <p className="text-xs text-ink-muted">
                Última actualización:{" "}
                {new Date().toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" })}
              </p>

              <h3 className="font-display font-semibold text-base mt-4">1. Reservas</h3>
              <p>
                Las reservas se confirman por WhatsApp o correo electrónico. {business.name} se reserva el
                derecho de liberar la mesa 15 minutos después de la hora reservada si el comensal no se
                presenta. Para grupos de 8 o más personas es obligatorio dejar los datos de una tarjeta como
                garantía.
              </p>

              <h3 className="font-display font-semibold text-base mt-4">2. Cancelaciones</h3>
              <p>
                Puede cancelar sin costo hasta 4 horas antes de la reserva. Para eventos privados y catering,
                aplican políticas específicas que se comparten al cotizar.
              </p>

              <h3 className="font-display font-semibold text-base mt-4">3. Catering y eventos</h3>
              <p>
                Para eventos privados y catering firmamos un contrato de servicios con anticipación. Se
                requiere anticipo del 50% para reservar fecha. El saldo se liquida el día del evento.
              </p>

              <h3 className="font-display font-semibold text-base mt-4">4. Precios e impuestos</h3>
              <p>
                Todos los precios están en pesos mexicanos (MXN) e incluyen IVA. Aceptamos Visa, Mastercard,
                American Express, efectivo y transferencia.
              </p>

              <h3 className="font-display font-semibold text-base mt-4">5. Alergias</h3>
              <p>
                Informe cualquier alergia al reservar y al llegar a la mesa. Nuestra cocina maneja
                ingredientes comunes (gluten, lácteos, frutos secos, mariscos, huevo) y no podemos garantizar
                una cocina 100% libre de trazas.
              </p>

              <h3 className="font-display font-semibold text-base mt-4">6. Legislación aplicable</h3>
              <p>
                Estos términos se rigen por la legislación mexicana. Cualquier controversia se resolverá ante
                los tribunales competentes de Mérida, Yucatán.
              </p>

              <h3 className="font-display font-semibold text-base mt-4">7. Contacto</h3>
              <p>
                Para dudas sobre estos términos:{" "}
                <a href={`mailto:${contact.email}`} className="text-accent hover:underline font-medium">
                  {contact.email}
                </a>{" "}
                o WhatsApp {contact.whatsappDisplay}.
              </p>
            </>
          )}
        </div>

        <div className="border-t border-slate-200 px-6 py-3 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-brand hover:bg-brand-light text-white text-sm font-semibold rounded-lg transition"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
