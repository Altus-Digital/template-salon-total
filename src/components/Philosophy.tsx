import { Link } from "react-router-dom";
import { siteConfig } from "@/site.config";
import { Icon } from "./Icon";

export function Philosophy() {
  const { philosophy, contact } = siteConfig;
  if (!philosophy) return null;

  return (
    <section id="filosofia" className="bg-white">
      <div className="grid md:grid-cols-2 min-h-[560px]">
        {/* Imagen */}
        <div
          className="relative min-h-[320px] md:min-h-full bg-slate-900"
          style={{
            backgroundImage: `url('${philosophy.imageUrl}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden
        />

        {/* Texto */}
        <div className="flex items-center bg-surface px-8 md:px-16 py-16 md:py-24">
          <div className="max-w-lg">
            <h2 className="font-display text-3xl md:text-5xl text-brand leading-tight mb-6">
              {philosophy.eyebrow}{" "}
              <span className="italic font-medium">{philosophy.title}</span>
            </h2>
            <p className="text-ink text-base md:text-lg leading-relaxed mb-8">
              {philosophy.body}
            </p>
            <Link
              to="/reservas"
              className="btn-magnetic inline-flex items-center gap-2 px-7 py-3.5 bg-brand hover:bg-brand-dark text-white font-medium rounded-md transition-colors"
            >
              <Icon name="calendar" className="w-4 h-4" />
              {philosophy.ctaLabel.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="italic">
                {philosophy.ctaLabel.split(" ").slice(-1)}
              </span>
            </Link>
            {contact.opentableUrl && (
              <a
                href={contact.opentableUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-3 inline-flex items-center gap-2 text-sm text-ink-muted hover:text-brand underline underline-offset-4"
              >
                o usa OpenTable
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
