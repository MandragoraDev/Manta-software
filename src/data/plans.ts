import type { Localized } from "@/i18n/config";

export type PlanId = "starter" | "growth" | "scale";

export type Plan = {
  id: PlanId;
  name: string;
  tagline: Localized;
  description: Localized;
  delivery: Localized;
  features: Localized<string[]>;
  highlighted?: boolean;
};

export const plans: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: { es: "Presencia & Conversión", en: "Presence & Conversion" },
    description: {
      es: "Para marcas y profesionales que necesitan una presencia digital impecable que genere contactos desde el día uno.",
      en: "For brands and professionals who need a flawless online presence that generates leads from day one.",
    },
    delivery: { es: "1 – 2 semanas", en: "1 – 2 weeks" },
    features: {
      es: [
        "Landing page profesional (hasta 6 secciones)",
        "Diseño responsive, mobile-first",
        "Animaciones modernas y fluidas",
        "Integración con WhatsApp y formulario",
        "SEO técnico + OpenGraph",
        "Analíticas y dominio configurados",
      ],
      en: [
        "Professional landing page (up to 6 sections)",
        "Responsive, mobile-first design",
        "Modern, fluid animations",
        "WhatsApp & contact form integration",
        "Technical SEO + OpenGraph",
        "Analytics and domain set up",
      ],
    },
  },
  {
    id: "growth",
    name: "Growth",
    highlighted: true,
    tagline: { es: "Tienda online o sistema a medida", en: "Online store or custom system" },
    description: {
      es: "Para negocios listos para vender online o digitalizar su operación con una plataforma propia.",
      en: "For businesses ready to sell online or digitize their operations with their own platform.",
    },
    delivery: { es: "4 – 8 semanas", en: "4 – 8 weeks" },
    features: {
      es: [
        "Todo lo de Starter",
        "E-commerce completo o plataforma web",
        "Panel administrativo a medida",
        "Base de datos y autenticación con roles",
        "Pagos QR, tarjetas y pasarelas",
        "Analíticas y reportes de negocio",
        "30 días de soporte post-lanzamiento",
      ],
      en: [
        "Everything in Starter",
        "Full e-commerce or web platform",
        "Custom admin dashboard",
        "Database and role-based authentication",
        "QR, card and gateway payments",
        "Business analytics and reports",
        "30 days of post-launch support",
      ],
    },
  },
  {
    id: "scale",
    name: "Scale",
    tagline: { es: "Automatización & IA · Enterprise", en: "Automation & AI · Enterprise" },
    description: {
      es: "Para empresas que quieren automatizar procesos, atender 24/7 con IA y escalar sobre infraestructura sólida.",
      en: "For companies that want to automate processes, serve customers 24/7 with AI and scale on solid infrastructure.",
    },
    delivery: { es: "Según alcance (8+ semanas)", en: "Scope-based (8+ weeks)" },
    features: {
      es: [
        "Agentes conversacionales con IA (WhatsApp / Web)",
        "Automatización de flujos de trabajo",
        "Integraciones con APIs, ERPs y CRMs",
        "Arquitectura cloud escalable",
        "Monitoreo, seguridad y respaldos",
        "Soporte prioritario con SLA",
      ],
      en: [
        "AI conversational agents (WhatsApp / Web)",
        "Workflow automation",
        "Integrations with APIs, ERPs and CRMs",
        "Scalable cloud architecture",
        "Monitoring, security and backups",
        "Priority support with SLA",
      ],
    },
  },
];

/** Valor de una celda en la tabla comparativa: incluido, no incluido o texto. */
export type ComparisonValue = boolean | Localized;

export const comparison: { label: Localized; values: [ComparisonValue, ComparisonValue, ComparisonValue] }[] = [
  { label: { es: "Diseño UI/UX a medida", en: "Custom UI/UX design" }, values: [true, true, true] },
  { label: { es: "Responsive & animaciones", en: "Responsive & animations" }, values: [true, true, true] },
  { label: { es: "SEO técnico", en: "Technical SEO" }, values: [true, true, true] },
  { label: { es: "Integración con WhatsApp", en: "WhatsApp integration" }, values: [true, true, true] },
  { label: { es: "Panel administrativo", en: "Admin dashboard" }, values: [false, true, true] },
  { label: { es: "Base de datos & autenticación", en: "Database & authentication" }, values: [false, true, true] },
  { label: { es: "Pagos QR / pasarelas", en: "QR payments / gateways" }, values: [false, true, true] },
  {
    label: { es: "Analíticas", en: "Analytics" },
    values: [
      { es: "Básicas", en: "Basic" },
      { es: "Avanzadas", en: "Advanced" },
      { es: "Avanzadas + BI", en: "Advanced + BI" },
    ],
  },
  {
    label: { es: "Agentes IA & automatización", en: "AI agents & automation" },
    values: [false, { es: "Opcional", en: "Optional" }, true],
  },
  {
    label: { es: "Integraciones con APIs externas", en: "External API integrations" },
    values: [false, { es: "Básicas", en: "Basic" }, { es: "Avanzadas", en: "Advanced" }],
  },
  { label: { es: "Infraestructura cloud escalable", en: "Scalable cloud infrastructure" }, values: [false, true, true] },
  {
    label: { es: "Soporte post-lanzamiento", en: "Post-launch support" },
    values: [
      { es: "15 días", en: "15 days" },
      { es: "30 días", en: "30 days" },
      { es: "90 días + SLA", en: "90 days + SLA" },
    ],
  },
  {
    label: { es: "Entrega estimada", en: "Estimated delivery" },
    values: [
      { es: "1 – 2 sem.", en: "1 – 2 wks" },
      { es: "4 – 8 sem.", en: "4 – 8 wks" },
      { es: "8+ sem.", en: "8+ wks" },
    ],
  },
];

export type AddonId = "maintenance" | "hosting" | "branding" | "audit";

export const addons: { id: AddonId; title: Localized; description: Localized }[] = [
  {
    id: "maintenance",
    title: { es: "Mantenimiento mensual", en: "Monthly maintenance" },
    description: {
      es: "Actualizaciones, respaldos, monitoreo y mejoras continuas con horas incluidas cada mes.",
      en: "Updates, backups, monitoring and continuous improvements with hours included every month.",
    },
  },
  {
    id: "hosting",
    title: { es: "Hosting & Cloud", en: "Hosting & Cloud" },
    description: {
      es: "Infraestructura administrada en Vercel, AWS o Supabase: dominio, SSL, CDN y escalado automático.",
      en: "Managed infrastructure on Vercel, AWS or Supabase: domain, SSL, CDN and auto-scaling.",
    },
  },
  {
    id: "branding",
    title: { es: "Branding UI", en: "UI Branding" },
    description: {
      es: "Identidad visual digital: logo, paleta, tipografía y un design system listo para crecer.",
      en: "Digital visual identity: logo, palette, typography and a design system ready to grow.",
    },
  },
  {
    id: "audit",
    title: { es: "Auditoría de rendimiento", en: "Performance audit" },
    description: {
      es: "Análisis de velocidad, SEO y accesibilidad de tu sitio actual con un plan de acción priorizado.",
      en: "Speed, SEO and accessibility analysis of your current site with a prioritized action plan.",
    },
  },
];
