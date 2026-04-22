import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

const links = [
  { to: "/menu", label: "Menú" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/galeria", label: "Galería" },
  { to: "/catering", label: "Catering" },
  { to: "/blog", label: "Blog" },
  { to: "/contacto", label: "Contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // El home usa hero oscuro → navbar empieza transparente.
  // Otras rutas: navbar siempre sólido.
  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const linkColor = transparent
    ? "text-white/90 hover:text-white"
    : "text-ink hover:text-accent";

  const brandColor = transparent ? "text-white" : "text-brand";

  const logoBoxBg = transparent
    ? "bg-white/15 text-white backdrop-blur border border-white/20"
    : "bg-brand text-white";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all ${
        transparent
          ? "bg-transparent"
          : "bg-white/90 backdrop-blur border-b border-slate-200 shadow-sm"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          to="/"
          className={`flex items-center gap-2 font-display font-bold text-lg tracking-tightest transition-colors ${brandColor}`}
        >
          {siteConfig.business.logoUrl ? (
            <img src={siteConfig.business.logoUrl} alt={siteConfig.business.name} className="h-9" />
          ) : (
            <>
              <span
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-colors ${logoBoxBg}`}
              >
                {siteConfig.business.name.charAt(0)}
              </span>
              {siteConfig.business.name}
            </>
          )}
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${linkColor} ${
                  isActive ? (transparent ? "text-white" : "text-accent") : ""
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          {siteConfig.contact.opentableUrl && (
            <a
              href={siteConfig.contact.opentableUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-3 py-2 text-sm font-semibold rounded-lg transition inline-flex items-center gap-2 border ${
                transparent
                  ? "border-white/40 text-white hover:bg-white/10"
                  : "border-brand text-brand hover:bg-brand hover:text-white"
              }`}
            >
              <Icon name="calendar" className="w-4 h-4" />
              OpenTable
            </a>
          )}
          <Link
            to="/reservas"
            className="px-4 py-2 bg-accent hover:brightness-110 text-white text-sm font-semibold rounded-lg transition inline-flex items-center gap-2 shadow-md shadow-accent/30"
          >
            <Icon name="calendar" className="w-4 h-4" />
            Reservar
          </Link>
        </nav>

        <button
          className={`md:hidden p-2 transition-colors ${transparent ? "text-white" : "text-ink"}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          <Icon name={open ? "close" : "menu"} className="w-6 h-6" />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-slate-200 px-6 py-4 space-y-3">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block text-sm font-medium ${isActive ? "text-accent" : "text-ink"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          {siteConfig.contact.opentableUrl && (
            <a
              href={siteConfig.contact.opentableUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center px-4 py-2 border border-brand text-brand text-sm font-semibold rounded-lg"
            >
              OpenTable
            </a>
          )}
          <Link
            to="/reservas"
            className="block text-center px-4 py-2 bg-accent text-white text-sm font-semibold rounded-lg"
          >
            Reservar
          </Link>
        </div>
      )}
    </header>
  );
}
