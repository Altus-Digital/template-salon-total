import { useEffect } from "react";
import { siteConfig } from "@/site.config";

/**
 * Inyecta JSON-LD Restaurant + Menu (Schema.org) en el <head>.
 */
export function SchemaOrg() {
  useEffect(() => {
    const { business, contact, hours, social, testimonials, googleReviews, menu, siteUrl } = siteConfig;

    const openingHours = hours
      .filter((h) => !/cerrado/i.test(h.hours))
      .map((h) => {
        const daysMap: Record<string, string> = {
          "lun - jue": "Mo-Th",
          "lun - vie": "Mo-Fr",
          "vie - sáb": "Fr-Sa",
          "vie - sab": "Fr-Sa",
          "sábado": "Sa",
          "sabado": "Sa",
          "domingo": "Su",
        };
        const key = h.label.toLowerCase().trim();
        const day = daysMap[key] ?? h.label;
        const [from, to] = h.hours.split(/[-–]/).map((s) => s.trim());
        return `${day} ${parseTime(from)}-${parseTime(to)}`;
      });

    const menuSchema = {
      "@type": "Menu",
      name: `Carta de ${business.name}`,
      hasMenuSection: menu.map((cat) => ({
        "@type": "MenuSection",
        name: cat.title,
        description: cat.metaDescription,
        hasMenuItem: cat.items.map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
          offers: {
            "@type": "Offer",
            priceCurrency: "MXN",
            price: item.price.replace(/\D/g, ""),
          },
        })),
      })),
    };

    const data = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      name: business.name,
      description: business.shortDescription,
      servesCuisine: business.cuisineType,
      priceRange: business.priceRange,
      acceptsReservations: "True",
      address: {
        "@type": "PostalAddress",
        streetAddress: contact.address,
        addressCountry: "MX",
      },
      telephone: contact.phone,
      email: contact.email,
      url: siteUrl || (typeof window !== "undefined" ? window.location.origin : ""),
      openingHours,
      sameAs: Object.values(social).filter(Boolean),
      hasMenu: menuSchema,
      aggregateRating: googleReviews
        ? {
            "@type": "AggregateRating",
            ratingValue: googleReviews.rating.toFixed(1),
            reviewCount: googleReviews.reviewCount,
          }
        : testimonials.length
        ? {
            "@type": "AggregateRating",
            ratingValue: (
              testimonials.reduce((s, t) => s + t.rating, 0) / testimonials.length
            ).toFixed(1),
            reviewCount: testimonials.length,
          }
        : undefined,
    };

    const id = "schema-org-ld";
    let el = document.getElementById(id) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement("script");
      el.id = id;
      el.type = "application/ld+json";
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(data);
  }, []);

  return null;
}

function parseTime(s: string) {
  if (!s) return "";
  const m = s.match(/(\d{1,2}):?(\d{0,2})\s*(AM|PM)?/i);
  if (!m) return s;
  let h = parseInt(m[1], 10);
  const min = m[2] ? m[2].padStart(2, "0") : "00";
  const ampm = (m[3] || "").toUpperCase();
  if (ampm === "PM" && h < 12) h += 12;
  if (ampm === "AM" && h === 12) h = 0;
  return `${String(h).padStart(2, "0")}:${min}`;
}
