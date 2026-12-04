import type { Localized } from "@/i18n/config";

export type ServiceId = "web" | "ecommerce" | "systems" | "ai";

export type Service = {
  id: ServiceId;
  title: Localized;
  description: Localized;
  tags: string[];
};

/** Servicios principales (Bento Grid de la home). */
export const services: Service[] = [
  {
    id: "web",
    title: { es: "Desarrollo Web & Landing Pages", en: "Web Development & Landing Pages" },
    description: {
      es: "Sitios ultrarrápidos que convierten visitas en clientes. Diseño a medida, animaciones fluidas y SEO técnico con Core Web Vitals en verde.",
      en: "Lightning-fast sites that turn visitors into customers. Custom design, fluid animations and technical SEO with green Core Web Vitals.",
    },
    tags: ["Next.js", "SEO", "Core Web Vitals"],
  },
  {
    id: "ecommerce",
    title: { es: "E-commerce & Pagos QR", en: "E-commerce & QR Payments" },
    description: {
      es: "Tiendas online con catálogo, carrito, inventario y cobros con QR, tarjetas y pasarelas locales e internacionales.",
      en: "Online stores with catalog, cart, inventory and payments via QR, cards and local or international gateways.",
    },
    tags: ["QR", "Stripe", "Inventario"],
  },
  {
    id: "systems",
    title: { es: "Sistemas a Medida", en: "Custom Systems" },
    description: {
      es: "ERP, CRM e inventarios diseñados alrededor de tu operación, no al revés. Roles, reportes y datos en tiempo real.",
      en: "ERP, CRM and inventory systems built around your operation, not the other way around. Roles, reports and real-time data.",
    },
    tags: ["ERP", "CRM", "Dashboards"],
  },
  {
    id: "ai",
    title: { es: "Automatización & Agentes IA", en: "Automation & AI Agents" },
    description: {
      es: "Agentes en WhatsApp que venden, responden y agendan 24/7, conectados a tu inventario, CRM y procesos internos.",
      en: "WhatsApp agents that sell, answer and book 24/7, connected to your inventory, CRM and internal workflows.",
    },
    tags: ["WhatsApp API", "LLMs", "n8n"],
  },
];
