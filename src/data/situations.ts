import type { Localized } from "@/i18n/config";

/**
 * "Situaciones que resolvemos" (home). Cada situación enlaza al caso de
 * estudio que la resuelve: `slug` debe existir en `src/data/projects.ts`.
 */
export const situations: { slug: string; problem: Localized; solution: Localized }[] = [
  {
    slug: "kantuta-store",
    problem: {
      es: "Vendes por Instagram y los pedidos se pierden entre los mensajes.",
      en: "You sell on Instagram and orders get lost between messages.",
    },
    solution: {
      es: "Tu propia tienda online, con pagos QR y el stock siempre al día.",
      en: "Your own online store, with QR payments and stock always up to date.",
    },
  },
  {
    slug: "ayni-ai",
    problem: {
      es: "Tu equipo responde las mismas preguntas cien veces al día.",
      en: "Your team answers the same questions a hundred times a day.",
    },
    solution: {
      es: "Un agente de IA en WhatsApp que responde, cotiza y vende las 24 horas.",
      en: "An AI agent on WhatsApp that answers, quotes and sells around the clock.",
    },
  },
  {
    slug: "illari-insights",
    problem: {
      es: "Cada sucursal reporta en su propio Excel y nadie ve el total.",
      en: "Every branch reports in its own spreadsheet and nobody sees the whole picture.",
    },
    solution: {
      es: "Un solo panel con tus números en tiempo real, por sucursal y producto.",
      en: "A single dashboard with your numbers in real time, by branch and product.",
    },
  },
  {
    slug: "chaski-orders",
    problem: {
      es: "Los pedidos llegan por teléfono, WhatsApp y apps, y algo siempre se escapa.",
      en: "Orders come in by phone, WhatsApp and apps, and something always slips through.",
    },
    solution: {
      es: "Una sola bandeja de pedidos, de la cocina hasta la puerta del cliente.",
      en: "One single order inbox, from the kitchen to the customer's door.",
    },
  },
];
