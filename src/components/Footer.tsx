import { Link } from "react-router-dom";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

export function Footer({
  onOpenPrivacy,
  onOpenTerms,
}: {
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}) {
  const { business, contact, social, menu } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-slate-300 pt-16 pb-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* Marca */}
        <div className="md:col-span-2">
          <p className="font-display font-bold text-2xl text-white mb-3">{business.name}</p>
          <p className="text-sm leading-relaxed text-slate-400 max-w-sm mb-5">
            {business.shortDescription}
          </p>
          <div className="flex items-center gap-3">
            {social.facebook && (
              <a href={social.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <Icon name="facebook" className="w-5 h-5" />
              </a>
            )}
            {social.instagram && (
              <a href={social.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <Icon name="instagram" className="w-5 h-5" />
              </a>
            )}
            {social.tiktok && (
              <a href={social.tiktok} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <Icon name="tiktok" className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        {/* Menú */}
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-4">Menú</p>
          <ul className="space-y-2 text-sm">
            {menu.slice(0, 5).map((cat) => (
              <li key={cat.slug}>
                <Link to={`/menu/${cat.slug}`} className="text-slate-400 hover:text-white transition-colors">
                  {cat.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/menu" className="text-accent hover:text-white transition-colors font-medium">
                Ver carta completa →
              </Link>
            </li>
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-4">Contacto</p>
          <ul className="space-y-2 text-sm text-slate-400">
            <li>{contact.address}</li>
            <li>
              <a href={`tel:${contact.phone}`} className="hover:text-white transition-colors">
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="hover:text-white transition-colors">
                {contact.email}
              </a>
            </li>
            <li>
              <Link to="/reservas" className="text-accent hover:text-white transition-colors font-medium">
                Reservar online →
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
        <p>© {year} {business.name}. Todos los derechos reservados.</p>
        <div className="flex items-center gap-4">
          <button onClick={onOpenPrivacy} className="hover:text-white transition-colors">
            Aviso de privacidad
          </button>
          <span className="text-slate-700">·</span>
          <button onClick={onOpenTerms} className="hover:text-white transition-colors">
            Términos y condiciones
          </button>
        </div>
        <p>
          Sitio web por <a href="https://altumdigital.mx" className="text-slate-400 hover:text-white transition-colors">Altum Digital</a>
        </p>
      </div>
    </footer>
  );
}
