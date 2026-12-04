import type { Localized } from "@/i18n/config";

/**
 * ─────────────────────────────────────────────────────────────────────
 *  CONFIGURACIÓN CENTRAL DEL SITIO
 *  Edita aquí datos de contacto, redes, precios referenciales y equipo.
 *  Ningún componente necesita cambios para actualizar esta información.
 * ─────────────────────────────────────────────────────────────────────
 */

export type SocialId = "instagram" | "linkedin" | "github" | "tiktok" | "x";

export type TeamMember = {
  name: string;
  role: Localized;
  bio: Localized;
  /** Ruta a la foto dentro de /public (ej. "/team/ana.jpg"). `null` muestra el avatar de marca. */
  photo: string | null;
  links: { linkedin?: string; github?: string };
  /** `true` para el fundador: su tarjeta se muestra primero y más grande en /nosotros. */
  featured?: boolean;
};

export const siteConfig = {
  name: "Manta Software",
  /** TODO: reemplazar por el dominio final (se usa en SEO, sitemap y OpenGraph). */
  url: "https://mantasoftware.com",
  description: {
    es: "Agencia de desarrollo de software en Bolivia: webs de alto impacto, e-commerce con pagos QR, sistemas a medida y automatización con IA para clientes de Latinoamérica y el mundo.",
    en: "Software development studio in Bolivia: high-impact websites, e-commerce with QR payments, custom systems and AI automation for clients across Latin America and worldwide.",
  } satisfies Localized,

  /** TODO: correo real de contacto. */
  email: "hola@mantasoftware.com",

  whatsapp: {
    /** Número en formato internacional, solo dígitos (sin "+", espacios ni guiones). */
    number: "59160797917",
    display: "+591 6079 7917",
    message: {
      es: "Hola Manta Software 👋 Me gustaría cotizar un proyecto.",
      en: "Hi Manta Software 👋 I'd like to get a quote for a project.",
    } satisfies Localized,
  },

  location: {
    city: "Cochabamba, Bolivia",
    timeZone: "America/La_Paz",
  },

  /** Horario de atención (hora local de `location.timeZone`). Días: 1 = lunes … 7 = domingo. */
  businessHours: {
    days: [1, 2, 3, 4, 5],
    open: 9,
    close: 19,
  },

  /** Enlace para agendar llamadas (Cal.com, Calendly…). Si está vacío, el CTA lleva a /contacto. */
  calendarUrl: "",

  /** TODO: URLs reales de redes sociales. */
  socials: {
    instagram: "https://instagram.com/mantasoftware",
    linkedin: "https://www.linkedin.com/company/mantasoftware",
    github: "https://github.com/mantasoftware",
    tiktok: "https://www.tiktok.com/@mantasoftware",
    x: "https://x.com/mantasoftware",
  } satisfies Record<SocialId, string>,

  /** Rangos referenciales por paquete. Pon `showRanges: false` para ocultarlos y mostrar solo "Cotizar". */
  pricing: {
    showRanges: true,
    ranges: {
      starter: { es: "US$ 450 – 900", en: "US$ 450 – 900" },
      growth: { es: "US$ 1.500 – 4.500", en: "US$ 1,500 – 4,500" },
      scale: { es: "Desde US$ 3.500", en: "From US$ 3,500" },
    } satisfies Record<"starter" | "growth" | "scale", Localized>,
  },

  brand: {
    /**
     * Para usar el logo final en SVG, colócalo en /public/logo.svg y cambia esto a "/logo.svg".
     * Con `null` se usa el componente vectorial <MantaLogo />.
     */
    logoSrc: null as string | null,
    logoWidth: 168,
    logoHeight: 40,
  },

  /**
   * TODO: nombres, fotos y enlaces reales.
   * El primer integrante es el fundador (`featured: true`); el resto se muestra como su equipo.
   */
  team: [
    {
      name: "Nombre Apellido",
      role: { es: "Fundador & CEO · Full-Stack Engineer", en: "Founder & CEO · Full-Stack Engineer" },
      // TODO: si quieres, añade en una frase por qué fundaste Manta.
      bio: {
        es: "Fundó Manta Software y lidera su visión, el producto y el desarrollo. Convierte ideas de negocio en arquitecturas claras y productos que se lanzan rápido, y acompaña personalmente cada proyecto.",
        en: "Founded Manta Software and leads its vision, product and engineering. Turns business ideas into clear architectures and products that ship fast, and personally oversees every project.",
      },
      photo: null,
      links: { linkedin: "https://www.linkedin.com/", github: "https://github.com/" },
      featured: true,
    },
    {
      name: "Nombre Apellido",
      role: { es: "CTO · AI Engineer", en: "CTO · AI Engineer" },
      bio: {
        es: "Lidera el área técnica junto al fundador: diseña la infraestructura y los agentes de IA. Obsesionado con el rendimiento, la seguridad y la automatización.",
        en: "Leads engineering alongside the founder: designs the infrastructure and AI agents. Obsessed with performance, security and automation.",
      },
      photo: null,
      links: { linkedin: "https://www.linkedin.com/", github: "https://github.com/" },
    },
  ] satisfies TeamMember[],
};

export type SiteConfig = typeof siteConfig;

export const navLinks = [
  { href: "/", key: "home" },
  { href: "/servicios", key: "services" },
  { href: "/proyectos", key: "projects" },
  { href: "/nosotros", key: "about" },
  { href: "/contacto", key: "contact" },
] as const;
