/**
 * Configuración del sitio — Salón TOTAL ($12,000).
 * Multi-page con 6 landings de categorías de servicio, landing de novias B2C,
 * booking wizard con calendario, bot conversacional, blog, membresías, shop,
 * perfiles de stylists, experiencias, ES/EN toggle.
 *
 * EDITABLE (CMS): Este archivo es el "CMS" del sitio. Todo lo que tocas aquí
 * se refleja inmediatamente en el template.
 */

// ============================================
// TIPOS (nuevo + legacy alias para compatibilidad)
// ============================================

export type ServiceItem = {
  name: string;
  description: string;
  price: string;                   // "$1,200"
  duration?: string;               // "60 min"
  tags?: ("popular" | "nuevo" | "signature" | "bridal")[];
  imageUrl?: string;
  allergens?: string[];            // retro-compat (no usado en salón)
};

export type ServiceCategory = {
  slug: string;                    // /servicios/:slug
  title: string;
  icon: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroImage: string;
  seoContent: string;
  items: ServiceItem[];
  relatedSlugs?: string[];
};

// Legacy aliases — componentes viejos usan Menu/MenuItem
export type MenuItem = ServiceItem;
export type MenuCategory = ServiceCategory;

export type TeamMember = {
  slug: string;                    // /equipo/:slug
  name: string;
  role: string;
  years: number;
  specialties: string[];
  instagram?: string;
  bio: string;
  photoUrl: string;
  portfolio?: string[];
};

export type Chef = {
  name: string;
  title: string;
  bio: string;
  photoUrl: string;
};

export type WhyUsItem = {
  title: string;
  description: string;
  icon: string;
};

export type ReservationStep = {
  title: string;
  description: string;
};

export type Testimonial = {
  name: string;
  text: string;
  rating: number;
  source?: string;
};

export type BusinessHours = {
  label: string;
  hours: string;
};

export type FAQ = {
  question: string;
  answer: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
};

export type Award = {
  name: string;
  year: string;
  logoUrl?: string;
};

export type Partner = {
  name: string;
  logoUrl?: string;
  description?: string;
};

export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingMinutes: number;
  coverUrl: string;
  content: string;
  tags?: string[];
};

export type GoogleReviewsBadge = {
  rating: number;
  reviewCount: number;
  profileUrl: string;
};

// ======== Bridal (antes Catering) ========
export type EventType = {
  name: string;
  icon: string;
  description: string;
  capacity: string;
  priceFrom?: string;
};

export type CateringCase = {
  client: string;
  event: string;
  guests: number;
  testimonial: string;
  imageUrl?: string;
};

export type CateringConfig = {
  enabled: boolean;
  headline: string;
  subheadline: string;
  eventTypes: EventType[];
  benefits: { title: string; description: string; icon: string }[];
  cases: CateringCase[];
};

// ======== Booking bot ========
export type ReservationBotFlow = {
  id: string;
  label: string;
  message: string;
};

export type ReservationBotConfig = {
  enabled: boolean;
  welcomeMessage: string;
  quickReplies: ReservationBotFlow[];
};

export type BookingSlot = {
  label: string;
  times: string[];
};

// ======== Nuevas estructuras de salón ========
export type Membership = {
  slug: string;
  name: string;
  tagline: string;
  pricePerMonth: number;
  features: string[];
  highlight?: boolean;
};

export type ShopProduct = {
  id: string;
  name: string;
  brand: string;
  category: "haircare" | "skincare" | "tools" | "fragrance" | "makeup";
  price: number;
  imageUrl: string;
  description: string;
  featured?: boolean;
};

export type Experience = {
  slug: string;                    // /experiencias/:slug
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  priceFrom: string;
  includes: string[];
  heroImage: string;
};

// ======== Integraciones ========
export type Integrations = {
  booking: {
    provider: "fresha" | "square" | "custom";
    freshaUrl?: string;
  };
  payments: {
    stripePublishableKey?: string;
    shopifyStoreDomain?: string;
  };
  analytics: {
    gaId?: string;
    metaPixelId?: string;
  };
  social: {
    instagram?: string;
    tiktok?: string;
    pinterest?: string;
  };
};

export type SiteConfig = {
  business: {
    name: string;
    tagline: string;
    shortDescription: string;
    logoUrl?: string;
    yearsExperience?: number;
    cuisineType: string;           // reutilizado como "especialidad"
    priceRange: string;
  };
  legal: {
    companyLegalName: string;
    rfc?: string;
    privacyContactEmail: string;
  };
  theme: {
    brand: string;
    brandDark: string;
    brandLight: string;
    accent: string;
  };
  contact: {
    whatsapp: string;
    whatsappDisplay: string;
    phone: string;
    email: string;
    address: string;
    googleMapsEmbed: string;
    googleMapsLink: string;
    opentableUrl?: string;         // retro-compat, no usado
    menuPdfUrl?: string;
  };
  philosophy?: {
    eyebrow: string;
    title: string;
    body: string;
    imageUrl: string;
    ctaLabel: string;
  };
  chef?: Chef;                     // legacy (=team[0])
  team: TeamMember[];
  hours: BusinessHours[];
  services: ServiceCategory[];
  menu: ServiceCategory[];         // legacy alias (=services)
  whyUs: WhyUsItem[];
  reservationSteps: ReservationStep[];
  awards: Award[];
  partners: Partner[];
  timeline: TimelineEvent[];
  gallery: string[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  stats: Stat[];
  reservations: {
    enabled: boolean;
    minGuests: number;
    maxGuests: number;
    advanceHours: number;
    policyText: string;
    slots: BookingSlot[];
  };
  blog: BlogPost[];
  googleReviews: GoogleReviewsBadge;
  siteUrl: string;
  social: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
    youtube?: string;
  };
  catering: CateringConfig;        // legacy (usado para Bridal)
  bridal: CateringConfig;          // alias explícito
  reservationBot: ReservationBotConfig;
  memberships: Membership[];
  shop: ShopProduct[];
  experiences: Experience[];
  integrations: Integrations;
};

// ====================================================================
// EDITABLE AQUÍ (CMS)
// ====================================================================

const team: TeamMember[] = [
  {
    slug: "isabela-moreno",
    name: "Isabela Moreno",
    role: "Directora Creativa & Colorista",
    years: 14,
    specialties: ["Balayage", "Color corrección", "Lived-in color"],
    instagram: "@isabela.colorist",
    bio: "Formada en Vidal Sassoon Londres y certificada Redken. Se especializa en balayage editorial y correcciones de color. Ha trabajado con editoriales para Vogue México y Harper's Bazaar Latinoamérica.",
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80",
  },
  {
    slug: "camila-reyes",
    name: "Camila Reyes",
    role: "Senior Stylist & Extensiones",
    years: 10,
    specialties: ["Cortes editoriales", "Extensiones Great Lengths", "Keratina"],
    instagram: "@camila.stylist",
    bio: "Maestra Great Lengths y embajadora de Olaplex México. Sus cortes son conocidos por el movimiento y la precisión editorial.",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80",
  },
  {
    slug: "daniela-paz",
    name: "Daniela Paz",
    role: "Makeup Artist & Bridal",
    years: 8,
    specialties: ["Maquillaje de novia", "Editorial", "Soft glam"],
    instagram: "@dani.makeupmx",
    bio: "Especialista en novias con más de 300 bodas. Formación en MAC Pro y Armani Beauty. Estilo limpio, luminoso y duradero para el día más importante.",
    photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80",
  },
  {
    slug: "renata-villar",
    name: "Renata Villar",
    role: "Nail Artist Senior",
    years: 7,
    specialties: ["Nail art", "Manicure japonesa", "Gel builder"],
    instagram: "@renata.nails",
    bio: "Certificada en técnica japonesa y The GelBottle. Su firma son los diseños minimalistas y los acabados cristal.",
    photoUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&q=80",
  },
  {
    slug: "valeria-ortega",
    name: "Valeria Ortega",
    role: "Facialist & Skincare Expert",
    years: 11,
    specialties: ["Hydrafacial", "Microneedling", "Dermaplaning"],
    instagram: "@valeria.skin",
    bio: "Cosmetóloga certificada por Dermalogica y Environ. Diseña protocolos personalizados para cada tipo de piel con foco en resultados clínicos visibles.",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
  },
  {
    slug: "paola-duarte",
    name: "Paola Duarte",
    role: "Stylist Junior & Tratamientos",
    years: 4,
    specialties: ["Blowouts", "Tratamientos Olaplex", "Peinados de evento"],
    instagram: "@pao.hair",
    bio: "Egresada de la Sassoon Academy. Especialista en peinados de evento y tratamientos de reparación para cabellos cansados.",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80",
  },
];

const services: ServiceCategory[] = [
  {
    slug: "corte-styling",
    title: "Corte & Styling",
    icon: "scissors",
    metaTitle: "Cortes y Styling Premium en Polanco | Noir & Or Atelier",
    metaDescription:
      "Cortes editoriales, blowouts, peinados de evento y tratamientos Olaplex en Polanco. Agenda tu cita con Camila o Paola.",
    heroHeadline: "Un corte que cambia cómo te ves al espejo",
    heroImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=80",
    seoContent: `Cada corte en Noir & Or empieza con un diagnóstico honesto: tu cara, tu estilo de vida, tu textura. Trabajamos cortes editoriales, cortes clásicos reinventados y acabados glass finish que duran semanas.

Los blowouts van con Dyson Airwrap y Olaplex No. 7 para sellar la fibra. Los peinados de evento los coordinamos con prueba previa para que llegues a tu boda, quince o graduación con total tranquilidad.`,
    items: [
      { name: "Consulta + corte signature", description: "Diagnóstico detallado + corte a medida con Isabela o Camila.", price: "$1,400", duration: "90 min", tags: ["signature"] },
      { name: "Corte premium", description: "Corte con stylist senior. Incluye lavado y secado editorial.", price: "$1,100", duration: "75 min", tags: ["popular"] },
      { name: "Corte express", description: "Mantenimiento rápido con stylist junior.", price: "$750", duration: "45 min" },
      { name: "Blowout Dyson", description: "Secado con Dyson Airwrap + Olaplex No. 7.", price: "$650", duration: "45 min", tags: ["popular"] },
      { name: "Peinado de evento", description: "Peinado para boda, quinceaños o gala. Incluye prueba.", price: "$1,800", duration: "75 min", tags: ["bridal"] },
      { name: "Flequillo / fringe", description: "Entre cortes, para mantener el flequillo perfecto.", price: "$280", duration: "20 min" },
    ],
    relatedSlugs: ["color", "tratamientos"],
  },
  {
    slug: "color",
    title: "Color",
    icon: "palette",
    metaTitle: "Balayage, Color y Mechas en Polanco | Noir & Or Atelier",
    metaDescription:
      "Balayage editorial, color correcciones, lived-in color y tintes low-tox. Agenda consulta con Isabela, colorista senior.",
    heroHeadline: "Color que se vive, no que se nota",
    heroImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1600&q=80",
    seoContent: `Trabajamos color sin amoniaco, con marcas como Goldwell, Wella Illumina y Davines. Cada trabajo de color incluye diagnóstico capilar, formulación personalizada y tratamiento de sellado Olaplex.

Las correcciones de color requieren consulta previa obligatoria (presencial o video). Agenda con Isabela para evaluar el estado de tu cabello y diseñar un plan por sesiones.`,
    items: [
      { name: "Balayage signature", description: "Balayage a mano libre con Isabela. Incluye tonalizador y Olaplex.", price: "$3,800", duration: "4 h", tags: ["signature", "popular"] },
      { name: "Balayage parcial", description: "Reflejos en marco frontal. Ideal para mantenimiento.", price: "$2,400", duration: "2.5 h" },
      { name: "Tinte retoque raíz", description: "Con color sin amoniaco + sellado Olaplex.", price: "$1,600", duration: "2 h", tags: ["popular"] },
      { name: "Tinte completo", description: "Color de cabeza completa. Lavado y secado incluidos.", price: "$2,200", duration: "2.5 h" },
      { name: "Lived-in color", description: "Técnica de degradado natural que crece bonito por 4-6 meses.", price: "$3,200", duration: "3 h", tags: ["nuevo"] },
      { name: "Color corrección", description: "Cambio de un color previo. Solo con consulta previa.", price: "Desde $4,500", duration: "4-6 h", tags: ["signature"] },
      { name: "Glossing / toner", description: "Refresca el color entre citas. Acabado glass.", price: "$950", duration: "45 min" },
    ],
    relatedSlugs: ["corte-styling", "tratamientos"],
  },
  {
    slug: "tratamientos",
    title: "Tratamientos",
    icon: "sparkle",
    metaTitle: "Tratamientos Capilares, Keratina, Olaplex | Noir & Or",
    metaDescription:
      "Keratina brasileña, Olaplex, botox capilar, tratamientos de reparación profunda para cabellos dañados en Polanco.",
    heroHeadline: "Reparación profunda, brillo visible",
    heroImage: "https://images.unsplash.com/photo-1595944924311-6c6f01a5af9d?w=1600&q=80",
    seoContent: `Nuestros tratamientos trabajan la fibra desde adentro. La keratina brasileña suaviza sin alisar 100%. El botox capilar nutre y aporta brillo por 6-8 semanas. Olaplex reconstruye enlaces de disulfuro dañados por color.

Todos los tratamientos incluyen diagnóstico capilar y plan de mantenimiento en casa.`,
    items: [
      { name: "Keratina brasileña", description: "Suaviza y disciplina el cabello por 3-4 meses. Sin formaldehído.", price: "$3,400", duration: "3 h", tags: ["popular"] },
      { name: "Botox capilar", description: "Tratamiento de hidratación y brillo. Dura 6-8 semanas.", price: "$1,800", duration: "90 min" },
      { name: "Olaplex intensivo (Nº 0-3)", description: "Reconstrucción profunda para cabellos dañados por color.", price: "$1,200", duration: "60 min", tags: ["signature"] },
      { name: "Mascarilla premium Kérastase", description: "Hidratación profunda con ritual de masaje capilar.", price: "$850", duration: "45 min" },
      { name: "Tratamiento anti-caída", description: "Protocolo de 4 sesiones con ampolletas Kerium.", price: "$2,800", duration: "60 min por sesión", tags: ["nuevo"] },
    ],
    relatedSlugs: ["color", "corte-styling"],
  },
  {
    slug: "manicure-pedicure",
    title: "Manicure & Pedicure",
    icon: "hand",
    metaTitle: "Manicure Gel, Nail Art, Pedicure Spa en Polanco | Noir & Or",
    metaDescription:
      "Manicure japonesa, gel builder, nail art minimalista y pedicure spa con Renata. Productos premium y esterilización hospitalaria.",
    heroHeadline: "Uñas que te hacen sentir cuidada",
    heroImage: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1600&q=80",
    seoContent: `Trabajamos con The GelBottle, OPI GelColor y Kokoist. Todas las herramientas se esterilizan en autoclave hospitalaria después de cada clienta. Usamos limas descartables.

Si buscas algo más allá del gel plano, agenda con Renata: diseños minimalistas, francés renovado y acabados cristal son su firma.`,
    items: [
      { name: "Manicure japonesa", description: "Técnica de pulido sin esmalte. Brillo natural por 3 semanas.", price: "$420", duration: "45 min", tags: ["signature"] },
      { name: "Manicure gel clásica", description: "Gel de color liso. Duración 3-4 semanas.", price: "$380", duration: "45 min", tags: ["popular"] },
      { name: "Gel builder / estructura", description: "Refuerza uña natural. Ideal para uñas frágiles.", price: "$520", duration: "60 min" },
      { name: "Nail art minimalista", description: "Diseño con Renata. Desde líneas hasta cromos.", price: "Desde $580", duration: "60 min", tags: ["nuevo"] },
      { name: "Pedicure spa", description: "Exfoliación, mascarilla de parafina y masaje. Esmalte gel incluido.", price: "$680", duration: "75 min", tags: ["popular"] },
      { name: "Remoción de gel", description: "Retiro profesional sin dañar la uña natural.", price: "$180", duration: "20 min" },
    ],
    relatedSlugs: ["facial-skin", "corte-styling"],
  },
  {
    slug: "facial-skin",
    title: "Facial & Skin",
    icon: "sparkle",
    metaTitle: "Hydrafacial, Microneedling, Dermaplaning en Polanco | Noir & Or",
    metaDescription:
      "Faciales clínicos con Hydrafacial, microneedling, dermaplaning y peelings químicos. Protocolos personalizados con Valeria.",
    heroHeadline: "Piel radiante, protocolos con evidencia",
    heroImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1600&q=80",
    seoContent: `Valeria diseña cada protocolo después de un diagnóstico con Visia y análisis de pH. Usamos Dermalogica, Environ y SkinCeuticals.

Los tratamientos avanzados (microneedling, peelings medios) requieren consulta previa y patch test 48 horas antes para descartar reacciones.`,
    items: [
      { name: "Hydrafacial signature", description: "Limpieza, exfoliación, extracción e hidratación. Resultado inmediato.", price: "$2,200", duration: "75 min", tags: ["signature", "popular"] },
      { name: "Facial clásico Valeria", description: "Facial personalizado con diagnóstico + 10 pasos.", price: "$1,650", duration: "75 min", tags: ["popular"] },
      { name: "Dermaplaning", description: "Exfoliación manual + extracción de vello facial fino.", price: "$1,200", duration: "45 min" },
      { name: "Microneedling", description: "Inducción de colágeno. Protocolo de 3 sesiones recomendado.", price: "$2,800", duration: "75 min", tags: ["nuevo"] },
      { name: "Peeling químico", description: "TCA o ácido glicólico. Según diagnóstico.", price: "Desde $1,900", duration: "45 min" },
      { name: "Radiofrecuencia facial", description: "Firmeza y tensado. Sin downtime.", price: "$1,800", duration: "60 min" },
    ],
    relatedSlugs: ["manicure-pedicure", "makeup"],
  },
  {
    slug: "makeup",
    title: "Make-up",
    icon: "star",
    metaTitle: "Maquillaje Profesional, Novia y Evento | Noir & Or Atelier",
    metaDescription:
      "Maquillaje de novia, soft glam, editorial y pruebas pre-evento con Daniela. Productos premium Armani, MAC, Charlotte Tilbury.",
    heroHeadline: "Maquillaje que dura de la ceremonia a la fiesta",
    heroImage: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1600&q=80",
    seoContent: `Daniela trabaja con técnicas de larga duración: primer correcto, capas finas, fijación profesional. Usa Armani Beauty, Charlotte Tilbury, MAC Pro y Hourglass.

Para novias ofrecemos prueba previa (obligatoria) y maquillaje el día del evento con opción de retoque y cambio de look.`,
    items: [
      { name: "Maquillaje novia + prueba", description: "Prueba previa + maquillaje el día. Retoque opcional.", price: "$4,200", duration: "2 h", tags: ["bridal", "signature"] },
      { name: "Maquillaje social", description: "Evento, graduación, gala.", price: "$1,400", duration: "60 min", tags: ["popular"] },
      { name: "Soft glam", description: "Look natural con realce. Incluye pestañas postizas.", price: "$1,200", duration: "60 min", tags: ["popular"] },
      { name: "Editorial / fotografía", description: "Maquillaje para sesión de fotos profesional.", price: "$1,800", duration: "75 min" },
      { name: "Clase de automaquillaje", description: "1:1 con Daniela. Aprende tu look signature.", price: "$2,500", duration: "2 h", tags: ["nuevo"] },
    ],
    relatedSlugs: ["facial-skin", "corte-styling"],
  },
];

export const siteConfig: SiteConfig = {
  business: {
    name: "Noir & Or Atelier",
    tagline: "Belleza hecha a tu medida",
    shortDescription:
      "Atelier de belleza premium en Polanco. Color editorial, cortes a medida, tratamientos avanzados, manicure, facial y novias. Un ritual diseñado para ti.",
    yearsExperience: 8,
    cuisineType: "Atelier de belleza premium",
    priceRange: "$$$",
  },
  legal: {
    companyLegalName: "Noir & Or Atelier S.A. de C.V.",
    rfc: "NOA000000XX0",
    privacyContactEmail: "privacidad@noiretor.mx",
  },
  theme: {
    brand: "#1a1a1a",
    brandDark: "#000000",
    brandLight: "#3d3d3d",
    accent: "#b89d62",
  },
  contact: {
    whatsapp: "525512345678",
    whatsappDisplay: "+52 55 1234 5678",
    phone: "55 1234 5678",
    email: "hola@noiretor.mx",
    address: "Masaryk 407, Polanco, CDMX",
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.6!2d-99.196!3d19.434!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDI2JzAyLjQiTiA5OcKwMTEnNDQuNCJX!5e0!3m2!1ses!2smx!4v1700000000000",
    googleMapsLink: "https://maps.google.com/?q=Masaryk+407+Polanco+CDMX",
    menuPdfUrl: "/servicios-noir-or.pdf",
  },
  philosophy: {
    eyebrow: "Un",
    title: "Ritual a tu Medida",
    body: "Creemos que la belleza se diseña, no se copia. Cada clienta llega con su historia, su textura y su manera de habitar el mundo. Nuestro trabajo es escuchar, diagnosticar y co-crear un ritual que se sienta tuyo. En Noir & Or no hay recetas: hay consultas, pruebas y pacientes ajustes hasta llegar al resultado que te hace sentir como tú, pero mejor.",
    imageUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200&q=80",
    ctaLabel: "Agenda tu Ritual",
  },
  chef: {
    name: team[0].name,
    title: team[0].role,
    bio: team[0].bio,
    photoUrl: team[0].photoUrl,
  },
  team,
  hours: [
    { label: "Lun - Vie", hours: "10:00 AM – 8:00 PM" },
    { label: "Sábado", hours: "9:00 AM – 8:00 PM" },
    { label: "Domingo", hours: "10:00 AM – 5:00 PM" },
  ],

  services,
  menu: services, // alias legacy

  whyUs: [
    {
      title: "Stylists con formación internacional",
      description: "Vidal Sassoon, Redken, Great Lengths, Dermalogica. Cada stylist está certificada por al menos una academia de renombre mundial.",
      icon: "award",
    },
    {
      title: "Producto premium sin compromiso",
      description: "Olaplex, Kérastase, Goldwell, Environ, Armani Beauty. Trabajamos solo con marcas que entregan resultados visibles.",
      icon: "sparkle",
    },
    {
      title: "Diagnóstico antes de cada ritual",
      description: "Ninguna cita empieza sin una consulta honesta de 5-10 minutos para entender tu historia y tus expectativas.",
      icon: "heart",
    },
    {
      title: "Esterilización hospitalaria",
      description: "Autoclave para uñas, limas descartables, protocolos COVID vigentes. Tu piel y tu uña natural son sagradas.",
      icon: "shield",
    },
  ],

  reservationSteps: [
    { title: "Elige servicio y stylist", description: "En Fresha, WhatsApp o con nuestro booking bot en menos de un minuto." },
    { title: "Cuéntanos tu historia", description: "Color previo, alergias, evento especial, expectativas. La consulta empieza antes de llegar." },
    { title: "Confirma con depósito", description: "30% para servicios arriba de $1,500. Se aplica al costo final." },
    { title: "Vive tu ritual", description: "Te recibimos con café, tu playlist y el tiempo necesario para hacerlo bien." },
  ],

  awards: [
    { name: "Vogue Beauty México — Best Salon 2025", year: "2025" },
    { name: "Harper's Bazaar Latinoamérica", year: "2024" },
    { name: "L'Officiel Mexico — Bridal Partner", year: "2024" },
    { name: "Glamour México — 10 Top Salons", year: "2023" },
    { name: "Allure Latino — Featured Atelier", year: "2023" },
    { name: "Elle México — Destination Beauty", year: "2022" },
  ],

  partners: [
    { name: "Olaplex", description: "Partner oficial de tratamientos reconstructivos." },
    { name: "Kérastase", description: "Salón autorizado boutique Kérastase México." },
    { name: "Great Lengths", description: "Maestra certificada en extensiones premium." },
    { name: "Dyson Professional", description: "Equipamiento Airwrap y supersonic en todos los espacios." },
    { name: "Dermalogica Pro", description: "Protocolos faciales con formulación profesional." },
    { name: "Environ Skin Care", description: "Distribuidor autorizado — skincare clínico." },
  ],

  timeline: [
    { year: "2018", title: "Abre Noir & Or", description: "Isabela abre el primer atelier con 2 estaciones de color y 1 facial en un local pequeño de Masaryk." },
    { year: "2020", title: "Primer premio Vogue", description: "Best Up-and-Coming Salon México 2020 por Vogue Beauty." },
    { year: "2021", title: "Llega Daniela (bridal)", description: "Inauguramos la división de novias con Daniela como Head Makeup Artist." },
    { year: "2023", title: "Expansión del atelier", description: "Mudanza al local actual: 6 estaciones, suite de novias y cabina de facial privada." },
    { year: "2024", title: "Bridal Partner oficial", description: "L'Officiel Mexico nos elige como Bridal Partner del año." },
    { year: "2025", title: "8 años, 12,000 clientas", description: "Celebramos 8 años con un equipo de 6 stylists y más de 12,000 clientas atendidas." },
  ],

  gallery: [
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200",
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200",
    "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1200",
    "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=1200",
    "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=1200",
    "https://images.unsplash.com/photo-1595944924311-6c6f01a5af9d?w=1200",
    "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=1200",
    "https://images.unsplash.com/photo-1588701177108-e1e8b2166b32?w=1200",
    "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200",
  ],

  testimonials: [
    { name: "Mariana T.", text: "Llevo 3 años solo con Isabela. Nunca había tenido un color que creciera tan bonito. Vale cada peso.", rating: 5, source: "Google" },
    { name: "Sofía R.", text: "Daniela hizo mi maquillaje de boda y aguantó 14 horas de foto, ceremonia, baile y after. Milagro.", rating: 5, source: "Google" },
    { name: "Regina M.", text: "El facial con Valeria es el único momento de la semana donde realmente desconecto. Mi piel lo nota.", rating: 5, source: "Instagram" },
  ],

  stats: [
    { label: "Años en Polanco", value: 8, suffix: "+" },
    { label: "Clientas atendidas", value: 12000, suffix: "+" },
    { label: "Stylists certificadas", value: 6, suffix: "" },
    { label: "Novias al año", value: 85, suffix: "+" },
  ],

  reservations: {
    enabled: true,
    minGuests: 1,
    maxGuests: 4,
    advanceHours: 4,
    policyText:
      "Las citas se confirman con depósito del 30% (servicios arriba de $1,500). Cancelaciones con más de 24 hrs son reembolsables. Ver política completa en los términos.",
    slots: [
      { label: "Mañana", times: ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30"] },
      { label: "Tarde", times: ["13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"] },
      { label: "Tarde-noche", times: ["17:00", "17:30", "18:00", "18:30", "19:00"] },
    ],
  },

  blog: [
    {
      slug: "como-pedir-balayage",
      title: "Cómo pedir el balayage que realmente quieres",
      excerpt: "La guía honesta: qué llevar de referencia, qué palabras usar y qué esperar en una consulta de color.",
      date: "2026-04-10",
      readingMinutes: 6,
      coverUrl: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1600&q=80",
      tags: ["color", "balayage"],
      content: `El balayage se ha convertido en la técnica de color más pedida del mundo. Pero "balayage" puede significar 20 cosas distintas. Esta guía te ayuda a comunicarte mejor con tu colorista.

Primero, trae referencias — pero de personas con tu tono de piel y tu color de base. Una foto de una rubia escandinava no te ayuda si tu cabello es castaño oscuro. Buscar en Pinterest con filtros "before after balayage morena" es un ejercicio mucho más útil.

Segundo, sé honesta sobre tu rutina. ¿Te lavas el cabello todos los días? ¿Usas planchas? ¿Vives en playa? Tu colorista necesita esa info para formular.

Tercero, define tu mantenimiento realista. Un balayage bien hecho dura 4-6 meses sin retoque. Pero si quieres un look siempre impecable, necesitarás toner cada 8 semanas.

Cuarto, entiende los costos. Un balayage completo toma 3-4 horas. Si te están cobrando $900, probablemente sea una tintura con mechas abiertas — no balayage real.

Agenda consulta con Isabela antes de comprometerte. 20 minutos de diagnóstico pueden ahorrarte una decisión que lamentarás por 6 meses.`,
    },
    {
      slug: "skincare-cdmx-contaminacion",
      title: "Skincare en CDMX: cómo lidiar con la contaminación",
      excerpt: "La realidad del smog, la altitud y el sol de la ciudad. Una rutina de 5 pasos validada por Valeria.",
      date: "2026-03-22",
      readingMinutes: 5,
      coverUrl: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1600&q=80",
      tags: ["skincare", "cdmx"],
      content: `Vivir en CDMX significa que tu piel está en guerra todos los días. Partículas PM2.5, radiación UV a 2,240 metros de altitud, sequedad en invierno. Esto no es pesimismo, es bioquímica.

La rutina mínima para sobrevivir sin brotes, manchas ni envejecimiento acelerado tiene 5 pasos:

1. Limpiador doble en la noche (balm + gel). El smog necesita emulsión para salir.
2. Antioxidante en la mañana (vitamina C 15-20%). Bloquea radicales libres del aire.
3. Hidratación con ceramidas. CDMX es un clima seco, tu barrera necesita reconstruirse diario.
4. Bloqueador SPF 50 todos los días (incluso en época de lluvias). Reaplicar cada 2-3 horas si estás al aire libre.
5. Una noche a la semana, exfoliante ácido suave (PHA o lactic, no retinol + ácido en la misma noche).

Agenda diagnóstico con Valeria para personalizar esta rutina a tu tipo de piel. Incluye lectura con Visia y recomendación de productos de Environ / Dermalogica adaptados.`,
    },
  ],

  googleReviews: {
    rating: 4.9,
    reviewCount: 648,
    profileUrl: "https://www.google.com/search?q=noir+et+or+atelier+polanco",
  },

  siteUrl: "https://noiretor.mx",

  faqs: [
    {
      question: "¿Necesito agendar cita o puedo llegar?",
      answer:
        "Siempre recomendamos agendar. Trabajamos con citas de duración variable y sin reserva es probable que no haya stylist disponible. Puedes agendar en Fresha, WhatsApp o con el booking bot en menos de un minuto.",
    },
    {
      question: "¿Qué política de cancelación manejan?",
      answer:
        "Cancelación con más de 24 hrs: sin costo. Menos de 24 hrs: se cobra 50% del servicio. No-show: 100%. Servicios arriba de $1,500 requieren depósito del 30% para confirmar.",
    },
    {
      question: "¿Puedo elegir stylist?",
      answer:
        "Por supuesto. Tenemos 6 stylists con perfiles distintos. Si es tu primera vez, cuéntanos qué buscas y te sugerimos la mejor combinación. Visita la página de cada una para ver portafolio.",
    },
    {
      question: "¿Qué productos usan?",
      answer:
        "En color: Goldwell, Wella Illumina, Davines. En tratamientos: Olaplex, Kérastase. En facial: Dermalogica, Environ, SkinCeuticals. En maquillaje: Armani, Charlotte Tilbury, MAC Pro. Sin compromisos.",
    },
    {
      question: "¿Hacen correcciones de color?",
      answer:
        "Sí, pero requieren consulta previa obligatoria con Isabela (presencial o video). El costo varía según el estado del cabello. Puede tomar 1 sesión o un plan de 3-4 sesiones espaciadas.",
    },
    {
      question: "¿Tienen paquete de novia?",
      answer:
        "Sí. Visita la sección Novias para ver nuestros 3 paquetes (Essentials, Signature, Atelier). Incluyen prueba, día B, trial de peinado y maquillaje, y coordinación con tu wedding planner.",
    },
  ],

  social: {
    instagram: "https://instagram.com/noiretor.atelier",
    tiktok: "https://tiktok.com/@noiretor",
    facebook: "https://facebook.com/noiretor.atelier",
  },

  // Bridal (usa estructura CateringConfig con semántica salón)
  catering: {
    enabled: true,
    headline: "Noir & Or Novias",
    subheadline:
      "Un equipo dedicado a diseñar el look del día más importante. Trial, coordinación con wedding planner, retoques y respaldo fotográfico.",
    eventTypes: [
      { name: "Novia Essentials", icon: "heart", description: "Trial + maquillaje día B + peinado. Perfecto para novias minimalistas.", capacity: "Solo novia", priceFrom: "$8,500" },
      { name: "Novia Signature", icon: "sparkle", description: "Trial + día B + retoque mediodía + pestañas + cambio de look para fiesta.", capacity: "Solo novia", priceFrom: "$14,900" },
      { name: "Novia Atelier", icon: "star", description: "Todo Signature + facial pre-boda + tratamiento capilar + mani/pedi + desplazamiento.", capacity: "Solo novia", priceFrom: "$26,500" },
      { name: "Damas de honor", icon: "users", description: "Paquete para 3-8 damas con maquillaje coordinado y peinado.", capacity: "3 a 8 personas", priceFrom: "$2,400 por persona" },
      { name: "Mamás de novios", icon: "heart", description: "Maquillaje y peinado para mamá de la novia y del novio.", capacity: "1 a 2 personas", priceFrom: "$2,800 por persona" },
      { name: "Pre-boda (rituales)", icon: "check", description: "Facial + tratamiento + mani/pedi 1-2 semanas antes. Prep integral.", capacity: "Solo novia", priceFrom: "$4,500" },
    ],
    benefits: [
      { title: "Trial obligatorio", description: "Antes del día B probamos peinado y maquillaje completo. Ajustes sin costo hasta tener el look perfecto.", icon: "check" },
      { title: "Coordinación con wedding planner", description: "Nos alineamos con tu planner y fotógrafo: horarios, orden y backstage documentado.", icon: "clock" },
      { title: "Respaldo el día B", description: "Kit de retoque + stylist on-call por teléfono hasta la pista. Si algo pasa, lo resolvemos.", icon: "shield" },
      { title: "Vive el ritual con las amigas", description: "Sala de novias privada con mimosas, música y espacio para 6 personas. Tu mañana de boda es tuya.", icon: "sparkle" },
    ],
    cases: [
      { client: "Mariana & Jorge", event: "Boda en Hacienda Chiconcuac", guests: 1, testimonial: "Daniela entendió exactamente lo que quería sin que tuviera que explicarlo 100 veces. Aguantó 14 horas perfecto." },
      { client: "Sofía & Alejandro", event: "Boda en Los Cabos", guests: 1, testimonial: "Viajaron con nosotros. La sala de novias hizo de esa mañana uno de los momentos favoritos de mi vida." },
      { client: "Regina & Mateo", event: "Civil y boda religiosa", guests: 1, testimonial: "Dos maquillajes distintos, coordinación impecable. El retoque al mediodía salvó las fotos." },
      { client: "Ana & Patricio", event: "Boda íntima", guests: 1, testimonial: "Incluí el paquete pre-boda: llegar descansada con piel perfecta cambió todo." },
    ],
  },
  bridal: {
    enabled: true,
    headline: "Noir & Or Novias",
    subheadline:
      "Un equipo dedicado a diseñar el look del día más importante. Trial, coordinación con wedding planner, retoques y respaldo fotográfico.",
    eventTypes: [],
    benefits: [],
    cases: [],
  },

  reservationBot: {
    enabled: true,
    welcomeMessage: "¡Hola! Soy el asistente de Noir & Or. ¿Qué ritual te gustaría agendar?",
    quickReplies: [
      { id: "balayage", label: "Balayage", message: "Hola, quiero agendar un balayage. Cuéntenme fecha y stylist disponible." },
      { id: "corte", label: "Corte & styling", message: "Hola, quiero agendar un corte con stylist senior." },
      { id: "novia", label: "Novia", message: "Hola, quiero cotizar paquete de novia. Mi boda es el _____." },
      { id: "facial", label: "Facial", message: "Hola, quiero agendar Hydrafacial con Valeria." },
      { id: "manicure", label: "Manicure", message: "Hola, quiero agendar manicure con Renata." },
      { id: "consulta", label: "Consulta de color", message: "Hola, necesito consulta de color antes de agendar. Tengo historial de color." },
    ],
  },

  memberships: [
    {
      slug: "essentials",
      name: "Essentials",
      tagline: "Mantenimiento mensual",
      pricePerMonth: 1900,
      features: [
        "1 blowout Dyson al mes",
        "1 manicure gel al mes",
        "10% descuento en producto retail",
        "Prioridad en booking (ventana 7 días)",
      ],
    },
    {
      slug: "signature",
      name: "Signature",
      tagline: "El ritual completo",
      pricePerMonth: 3900,
      highlight: true,
      features: [
        "Todo en Essentials",
        "1 tratamiento Olaplex trimestral",
        "1 facial express mensual",
        "15% descuento en color y tratamientos",
        "Acceso a eventos privados del atelier",
      ],
    },
    {
      slug: "atelier",
      name: "Atelier",
      tagline: "Acceso VIP",
      pricePerMonth: 6900,
      features: [
        "Todo en Signature",
        "1 balayage parcial anual incluido",
        "1 Hydrafacial trimestral",
        "20% descuento global",
        "Stylist asignada + WhatsApp directo",
        "Regalo de cumpleaños",
      ],
    },
  ],

  shop: [
    { id: "olaplex-3", name: "Olaplex No. 3 Hair Perfector", brand: "Olaplex", category: "haircare", price: 890, imageUrl: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600", description: "Tratamiento pre-lavado que reconstruye enlaces dañados. Uso 1x por semana.", featured: true },
    { id: "kerastase-elixir", name: "Elixir Ultime Aceite Capilar", brand: "Kérastase", category: "haircare", price: 1290, imageUrl: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600", description: "Aceite multi-uso con 4 aceites preciosos. Para brillo y disciplina.", featured: true },
    { id: "dyson-airwrap", name: "Dyson Airwrap Complete", brand: "Dyson", category: "tools", price: 12990, imageUrl: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600", description: "Moldeador multi-estilo con tecnología Coanda. El favorito de nuestras stylists." },
    { id: "dermalogica-daily", name: "Daily Microfoliant", brand: "Dermalogica", category: "skincare", price: 1450, imageUrl: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600", description: "Exfoliante en polvo diario. Pieles sensibles incluidas.", featured: true },
    { id: "environ-cquence", name: "C-Quence Serum 1", brand: "Environ", category: "skincare", price: 2890, imageUrl: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600", description: "Serum con vitaminas A, C, E + péptidos. Anti-edad nivel clínico." },
    { id: "olaplex-7", name: "Olaplex No. 7 Bonding Oil", brand: "Olaplex", category: "haircare", price: 790, imageUrl: "https://images.unsplash.com/photo-1556228852-80b6e5eeff06?w=600", description: "Aceite ligero termoprotector. Indispensable antes de plancha." },
    { id: "armani-lip", name: "Lip Maestro 400", brand: "Armani Beauty", category: "makeup", price: 890, imageUrl: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600", description: "Labial líquido mate de larga duración. Tono signature del atelier." },
    { id: "byredo-blanche", name: "Blanche Eau de Parfum", brand: "Byredo", category: "fragrance", price: 4890, imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600", description: "Aroma blanco y limpio. El ambiente de nuestro atelier, embotellado." },
    { id: "gelbottle-kit", name: "Kit GelBottle Home", brand: "The GelBottle", category: "tools", price: 2490, imageUrl: "https://images.unsplash.com/photo-1556228578-567ba127e37f?w=600", description: "Kit para mantenimiento de gel en casa. Incluye lámpara LED y 3 tonos." },
    { id: "skinceuticals-ce", name: "C E Ferulic", brand: "SkinCeuticals", category: "skincare", price: 3890, imageUrl: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=600", description: "Antioxidante con 15% L-ácido ascórbico + vitamina E + ferulic. El estándar mundial." },
    { id: "charlotte-glow", name: "Charlotte's Magic Cream", brand: "Charlotte Tilbury", category: "skincare", price: 2290, imageUrl: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600", description: "Hidratante con efecto glow inmediato. Perfecta antes de maquillaje." },
    { id: "mac-ruby", name: "Lipstick Ruby Woo", brand: "MAC", category: "makeup", price: 490, imageUrl: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600", description: "El rojo clásico universal. Acabado mate retro." },
  ],

  experiences: [
    {
      slug: "novia-atelier",
      title: "Novia Atelier",
      subtitle: "Ritual completo pre + día B",
      description: "Un paquete de 6 semanas: facial signature, tratamiento capilar mensual, manicure, trial de peinado y maquillaje, coordinación con tu wedding planner y día B con retoque y cambio de look.",
      duration: "6 semanas + día B",
      priceFrom: "$26,500",
      includes: [
        "Facial Hydrafacial x 2 sesiones",
        "Tratamiento Olaplex x 2",
        "Balayage parcial + glossing",
        "Trial peinado y maquillaje",
        "Día B completo con retoque",
        "Cambio de look para fiesta",
      ],
      heroImage: "https://images.unsplash.com/photo-1519741497674-413f98c8651e?w=1600&q=80",
    },
    {
      slug: "mother-daughter",
      title: "Mother & Daughter",
      subtitle: "Un ritual compartido",
      description: "3 horas juntas para ambas. Diseñado para cumpleaños, día de las madres, aniversarios o simplemente porque sí. Incluye blowout, manicure y facial express para las dos.",
      duration: "3 horas",
      priceFrom: "$3,800",
      includes: [
        "Blowout Dyson x 2",
        "Manicure gel x 2",
        "Facial express x 2",
        "Café + champagne + canapés",
        "Playlist personalizada",
      ],
      heroImage: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=1600&q=80",
    },
    {
      slug: "ceo-refresh",
      title: "CEO Refresh",
      subtitle: "90 minutos que cambian tu semana",
      description: "Blowout + manicure express + dermaplaning. Para esa clienta que maneja equipos, tiempos imposibles y necesita llegar lista al siguiente lunes sin sacrificar su lunch.",
      duration: "90 min",
      priceFrom: "$2,400",
      includes: [
        "Blowout Dyson express",
        "Manicure gel clásica",
        "Dermaplaning express",
        "Café + snack saludable",
        "Wi-Fi de alta velocidad",
      ],
      heroImage: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1600&q=80",
    },
    {
      slug: "reset-dominical",
      title: "Reset Dominical",
      subtitle: "Domingo de cuidado profundo",
      description: "Una vez al mes. Tratamiento capilar, facial, manicure y pedicure spa. Cierra tu semana como si empezaras de cero.",
      duration: "4 horas",
      priceFrom: "$3,200",
      includes: [
        "Mascarilla premium Kérastase",
        "Facial clásico Valeria",
        "Manicure + pedicure spa",
        "Brunch saludable",
        "Descuento 15% en retail",
      ],
      heroImage: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1600&q=80",
    },
  ],

  integrations: {
    booking: {
      provider: "fresha",
      freshaUrl: "https://www.fresha.com/a/noir-et-or-atelier-mexico-city",
    },
    payments: {
      stripePublishableKey: "pk_test_replace_me",
      shopifyStoreDomain: "noiretor.myshopify.com",
    },
    analytics: {
      gaId: "G-XXXXXXXXXX",
      metaPixelId: "000000000000000",
    },
    social: {
      instagram: "@noiretor.atelier",
      tiktok: "@noiretor",
      pinterest: "@noiretor_atelier",
    },
  },
};
