import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

type BotMessage = {
  from: "bot" | "user";
  text: string;
};

/**
 * Bot conversacional de reservas: simula conversación local, al elegir opción
 * abre WhatsApp real con mensaje prellenado. Cero dependencias externas.
 */
export function ReservationBot() {
  const { reservationBot, contact, business, hours } = siteConfig;
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<BotMessage[]>([]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || messages.length > 0) return;
    setTyping(true);
    const t = setTimeout(() => {
      setMessages([{ from: "bot", text: reservationBot.welcomeMessage }]);
      setTyping(false);
    }, 600);
    return () => clearTimeout(t);
  }, [open, messages.length, reservationBot.welcomeMessage]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  if (!reservationBot.enabled) return null;

  function handleReply(label: string, message: string) {
    setMessages((prev) => [...prev, { from: "user", text: label }]);
    setTyping(true);
    setTimeout(() => {
      const reply = `¡Perfecto! Te llevamos a WhatsApp con tu mensaje listo para enviar a ${business.name}.`;
      setMessages((prev) => [...prev, { from: "bot", text: reply }]);
      setTyping(false);
      setTimeout(() => {
        window.open(
          `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`,
          "_blank",
        );
      }, 500);
    }, 700);
  }

  return (
    <>
      {/* Panel */}
      <div
        className={`fixed bottom-24 right-5 z-50 w-[340px] max-w-[calc(100vw-2.5rem)] transition-all duration-300 ${
          open ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div className="bg-white rounded-2xl shadow-2xl shadow-black/20 overflow-hidden border border-slate-200">
          {/* Header */}
          <div className="bg-[#128C7E] text-white px-4 py-3 flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-white text-[#128C7E] flex items-center justify-center font-bold">
                <Icon name="calendar" className="w-6 h-6" />
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-[#128C7E]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{business.name}</p>
              <p className="text-xs opacity-80">Asistente de reservas · En línea</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="text-white/80 hover:text-white p-1"
            >
              <Icon name="x" className="w-5 h-5" />
            </button>
          </div>

          {/* Chat */}
          <div
            ref={listRef}
            className="bg-[#ECE5DD] h-80 overflow-y-auto p-4 space-y-2"
            style={{
              backgroundImage:
                "url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22><path d=%22M30 10 L50 30 L30 50 L10 30 Z%22 fill=%22none%22 stroke=%22%23d9cfc5%22 stroke-width=%220.3%22/></svg>')",
            }}
          >
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    m.from === "user"
                      ? "bg-[#DCF8C6] text-ink rounded-br-sm"
                      : "bg-white text-ink rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-white px-3 py-2 rounded-2xl rounded-bl-sm shadow-sm flex gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
          </div>

          {/* Quick replies */}
          <div className="bg-white p-3 border-t border-slate-100">
            <p className="text-[10px] uppercase tracking-wider text-ink-muted mb-2 font-semibold">
              Selecciona una opción
            </p>
            <div className="flex flex-wrap gap-1.5">
              {reservationBot.quickReplies.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => handleReply(q.label, q.message)}
                  className="px-3 py-1.5 bg-[#128C7E]/10 hover:bg-[#128C7E]/20 text-[#128C7E] text-xs font-semibold rounded-full transition-colors"
                >
                  {q.label}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-ink-muted mt-3 text-center">
              {hours[0]?.label}: {hours[0]?.hours}
            </p>
          </div>
        </div>
      </div>

      {/* Burbuja */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Cerrar chat" : "Abrir asistente de reservas"}
        className="fixed bottom-5 right-5 z-50 w-14 h-14 bg-[#25D366] hover:brightness-110 text-white rounded-full shadow-2xl shadow-green-600/40 flex items-center justify-center transition-transform hover:scale-105"
      >
        {open ? <Icon name="x" className="w-7 h-7" /> : <Icon name="calendar" className="w-7 h-7" />}
        {!open && (
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-30 animate-ping" />
        )}
      </button>
    </>
  );
}
