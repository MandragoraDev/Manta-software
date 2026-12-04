import type { Localized } from "@/i18n/config";

/**
 * ─────────────────────────────────────────────────────────────────────
 *  PROYECTOS — DATOS DE EJEMPLO
 *  Estos casos son ilustrativos (nombres, cifras y resultados incluidos).
 *  Reemplázalos por proyectos reales antes de publicar el sitio.
 *  - `cover`: ruta a una captura real en /public (ej. "/projects/kantuta.jpg").
 *    Si está vacío se muestra el mockup vectorial (`mockup`).
 *  - `demoUrl`: si existe, se muestra "Ver demo en vivo".
 * ─────────────────────────────────────────────────────────────────────
 */

export type ProjectCategory = "web" | "ecommerce" | "systems" | "ai";
export type MockupVariant = "ecommerce" | "chat" | "mobile" | "analytics";

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  year: string;
  title: Localized;
  summary: Localized;
  client: Localized;
  industry: Localized;
  role: Localized;
  challenge: Localized;
  solution: Localized;
  solutionPoints: Localized<string[]>;
  stack: { layer: Localized; items: string[] }[];
  tags: string[];
  results: { value: string; label: Localized }[];
  mockup: MockupVariant;
  cover?: string;
  demoUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "kantuta-store",
    name: "Kantuta Store",
    category: "ecommerce",
    year: "2025",
    featured: true,
    title: {
      es: "E-commerce de moda con pagos QR",
      en: "Fashion e-commerce with QR payments",
    },
    summary: {
      es: "Tienda online para una marca de moda que pasó de vender solo por Instagram a una plataforma propia con pagos QR instantáneos e inventario sincronizado.",
      en: "An online store for a fashion brand that went from selling only through Instagram to its own platform with instant QR payments and synced inventory.",
    },
    client: { es: "Confidencial (NDA)", en: "Confidential (NDA)" },
    industry: { es: "Retail de moda", en: "Fashion retail" },
    role: {
      es: "UX/UI, desarrollo full-stack, pagos e infraestructura",
      en: "UX/UI, full-stack development, payments and infrastructure",
    },
    challenge: {
      es: "La marca vendía por mensajes directos: pedidos perdidos, stock desactualizado y comprobantes de pago revisados a mano. Cada venta tomaba en promedio 20 minutos de atención y no había datos para decidir qué producir.",
      en: "The brand sold through DMs: lost orders, outdated stock and payment receipts checked by hand. Each sale took around 20 minutes of attention and there was no data to decide what to produce.",
    },
    solution: {
      es: "Construimos un e-commerce rápido y visual con checkout en 3 pasos, cobro por QR con confirmación automática y un panel para gestionar productos, tallas e inventario en tiempo real.",
      en: "We built a fast, visual e-commerce store with a 3-step checkout, QR payments with automatic confirmation and a dashboard to manage products, sizes and inventory in real time.",
    },
    solutionPoints: {
      es: [
        "Checkout optimizado para móvil con pago QR y tarjeta",
        "Confirmación de pagos automática vía webhooks",
        "Panel administrativo con inventario por talla y color",
        "Notificaciones de pedido por WhatsApp y email",
      ],
      en: [
        "Mobile-optimized checkout with QR and card payments",
        "Automatic payment confirmation via webhooks",
        "Admin dashboard with inventory by size and color",
        "Order notifications via WhatsApp and email",
      ],
    },
    stack: [
      { layer: { es: "Frontend", en: "Frontend" }, items: ["Next.js", "TypeScript", "Tailwind CSS"] },
      { layer: { es: "Backend", en: "Backend" }, items: ["Node.js", "Route Handlers", "Webhooks"] },
      { layer: { es: "Datos", en: "Data" }, items: ["PostgreSQL", "Prisma", "Redis"] },
      { layer: { es: "Infra & pagos", en: "Infra & payments" }, items: ["Vercel", "API QR bancaria", "Stripe"] },
    ],
    tags: ["Next.js", "PostgreSQL", "Pagos QR", "Stripe"],
    results: [
      { value: "+42%", label: { es: "Conversión en móvil", en: "Mobile conversion" } },
      { value: "0.9s", label: { es: "Tiempo de carga (LCP)", en: "Load time (LCP)" } },
      { value: "-85%", label: { es: "Tiempo de gestión por pedido", en: "Handling time per order" } },
    ],
    mockup: "ecommerce",
  },
  {
    slug: "ayni-ai",
    name: "Ayni AI",
    category: "ai",
    year: "2025",
    featured: true,
    title: {
      es: "Agente de WhatsApp con IA para ventas e inventario",
      en: "AI WhatsApp agent for sales and inventory",
    },
    summary: {
      es: "Un agente conversacional que atiende, cotiza y vende 24/7 por WhatsApp, conectado en tiempo real al inventario de un distribuidor mayorista.",
      en: "A conversational agent that answers, quotes and sells 24/7 on WhatsApp, connected in real time to a wholesale distributor's inventory.",
    },
    client: { es: "Confidencial (NDA)", en: "Confidential (NDA)" },
    industry: { es: "Distribución mayorista", en: "Wholesale distribution" },
    role: {
      es: "Diseño conversacional, IA, integraciones y backend",
      en: "Conversation design, AI, integrations and backend",
    },
    challenge: {
      es: "El equipo comercial recibía cientos de mensajes diarios con preguntas repetidas de precios y stock. Las respuestas tardaban horas y muchas ventas se perdían fuera del horario laboral.",
      en: "The sales team received hundreds of daily messages with repetitive questions about prices and stock. Replies took hours and many sales were lost outside business hours.",
    },
    solution: {
      es: "Diseñamos un agente de IA que entiende lenguaje natural, consulta stock y precios en vivo, arma cotizaciones, genera links de pago y deriva a un humano cuando hace falta.",
      en: "We designed an AI agent that understands natural language, checks live stock and prices, builds quotes, generates payment links and hands off to a human when needed.",
    },
    solutionPoints: {
      es: [
        "Respuestas con contexto del catálogo (RAG)",
        "Consulta de stock y precios en tiempo real",
        "Cotizaciones y links de pago automáticos",
        "Traspaso a un asesor humano con historial completo",
      ],
      en: [
        "Answers grounded in the catalog (RAG)",
        "Real-time stock and price lookups",
        "Automatic quotes and payment links",
        "Handoff to a human agent with full history",
      ],
    },
    stack: [
      { layer: { es: "Canal", en: "Channel" }, items: ["WhatsApp Cloud API", "Webhooks"] },
      { layer: { es: "IA", en: "AI" }, items: ["LLMs", "RAG", "pgvector"] },
      { layer: { es: "Backend", en: "Backend" }, items: ["Python", "FastAPI", "Redis"] },
      { layer: { es: "Infra", en: "Infra" }, items: ["Docker", "AWS", "PostgreSQL"] },
    ],
    tags: ["Python", "LLMs", "WhatsApp API", "AWS"],
    results: [
      { value: "70%", label: { es: "Consultas resueltas sin intervención", en: "Queries resolved autonomously" } },
      { value: "24/7", label: { es: "Atención y ventas activas", en: "Always-on sales and support" } },
      { value: "< 5s", label: { es: "Tiempo de respuesta promedio", en: "Average response time" } },
    ],
    mockup: "chat",
  },
  {
    slug: "illari-insights",
    name: "Illari Insights",
    category: "systems",
    year: "2024",
    featured: true,
    title: {
      es: "Dashboard analítico empresarial multi-sucursal",
      en: "Multi-branch business analytics dashboard",
    },
    summary: {
      es: "Una plataforma de inteligencia de negocio que unifica ventas, inventario y márgenes de todas las sucursales en un solo tablero en tiempo real.",
      en: "A business intelligence platform that unifies sales, inventory and margins from every branch into a single real-time dashboard.",
    },
    client: { es: "Confidencial (NDA)", en: "Confidential (NDA)" },
    industry: { es: "Retail multi-sucursal", en: "Multi-branch retail" },
    role: {
      es: "Arquitectura de datos, desarrollo full-stack y visualización",
      en: "Data architecture, full-stack development and visualization",
    },
    challenge: {
      es: "Cada sucursal reportaba en planillas distintas. Consolidar la información tomaba días y las decisiones se tomaban con datos de la semana anterior.",
      en: "Each branch reported in different spreadsheets. Consolidating took days and decisions were made with last week's data.",
    },
    solution: {
      es: "Creamos un pipeline que centraliza los datos de cada punto de venta y un dashboard con KPIs, alertas y proyecciones, con permisos por rol para gerencia y encargados.",
      en: "We built a pipeline that centralizes data from every point of sale and a dashboard with KPIs, alerts and forecasts, with role-based access for managers and staff.",
    },
    solutionPoints: {
      es: [
        "Sincronización automática de ventas e inventario",
        "KPIs por sucursal, categoría y vendedor",
        "Alertas de stock bajo y márgenes atípicos",
        "Reportes exportables y proyección de demanda",
      ],
      en: [
        "Automatic sales and inventory sync",
        "KPIs by branch, category and salesperson",
        "Alerts for low stock and unusual margins",
        "Exportable reports and demand forecasting",
      ],
    },
    stack: [
      { layer: { es: "Frontend", en: "Frontend" }, items: ["Next.js", "TypeScript", "Recharts"] },
      { layer: { es: "API", en: "API" }, items: ["Node.js", "tRPC", "Auth por roles"] },
      { layer: { es: "Datos", en: "Data" }, items: ["PostgreSQL", "Python ETL", "Cron jobs"] },
      { layer: { es: "Infra", en: "Infra" }, items: ["Docker", "AWS", "CI/CD"] },
    ],
    tags: ["Next.js", "Python", "PostgreSQL", "Docker"],
    results: [
      { value: "12", label: { es: "Sucursales unificadas", en: "Branches unified" } },
      { value: "3d → 0", label: { es: "Días para consolidar reportes", en: "Days to consolidate reports" } },
      { value: "-20h", label: { es: "De trabajo manual por semana", en: "Of manual work per week" } },
    ],
    mockup: "analytics",
  },
  {
    slug: "chaski-orders",
    name: "Chaski",
    category: "web",
    year: "2024",
    title: {
      es: "App móvil de gestión de pedidos y delivery",
      en: "Order management and delivery mobile app",
    },
    summary: {
      es: "Aplicación para restaurantes que centraliza pedidos de todos los canales, los envía a cocina y coordina repartidores con rutas optimizadas.",
      en: "An app for restaurants that centralizes orders from every channel, sends them to the kitchen and coordinates riders with optimized routes.",
    },
    client: { es: "Confidencial (NDA)", en: "Confidential (NDA)" },
    industry: { es: "Gastronomía & delivery", en: "Food & delivery" },
    role: {
      es: "Producto, diseño de app y desarrollo móvil + backend",
      en: "Product, app design, and mobile + backend development",
    },
    challenge: {
      es: "Los pedidos llegaban por teléfono, WhatsApp y apps de terceros. Había errores en cocina, repartidores sin rutas claras y clientes sin visibilidad del estado de su pedido.",
      en: "Orders came in by phone, WhatsApp and third-party apps. There were kitchen mistakes, riders without clear routes and customers with no visibility on their order status.",
    },
    solution: {
      es: "Desarrollamos una app multiplataforma con estados de pedido en tiempo real, una vista de cocina y una app de repartidor con navegación y prueba de entrega.",
      en: "We built a cross-platform app with real-time order status, a kitchen display and a rider app with navigation and proof of delivery.",
    },
    solutionPoints: {
      es: [
        "Bandeja unificada de pedidos multicanal",
        "Estados en tiempo real para cocina, reparto y cliente",
        "Rutas optimizadas y seguimiento en vivo",
        "Métricas de tiempos de preparación y entrega",
      ],
      en: [
        "Unified multichannel order inbox",
        "Real-time status for kitchen, riders and customers",
        "Optimized routes and live tracking",
        "Prep and delivery time metrics",
      ],
    },
    stack: [
      { layer: { es: "Móvil", en: "Mobile" }, items: ["React Native", "Expo", "TypeScript"] },
      { layer: { es: "Backend", en: "Backend" }, items: ["Supabase", "Edge Functions", "Realtime"] },
      { layer: { es: "Datos", en: "Data" }, items: ["PostgreSQL", "Row Level Security"] },
      { layer: { es: "Servicios", en: "Services" }, items: ["Google Maps API", "Push notifications"] },
    ],
    tags: ["React Native", "Supabase", "Realtime", "Maps"],
    results: [
      { value: "-35%", label: { es: "Errores en pedidos", en: "Order errors" } },
      { value: "+2.4k", label: { es: "Pedidos gestionados al mes", en: "Orders handled per month" } },
      { value: "-18min", label: { es: "Tiempo promedio de entrega", en: "Average delivery time" } },
    ],
    mockup: "mobile",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export const featuredProjects = projects.filter((project) => project.featured);
