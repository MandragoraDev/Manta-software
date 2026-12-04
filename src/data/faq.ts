import type { Localized } from "@/i18n/config";

export const faq: { question: Localized; answer: Localized }[] = [
  {
    question: {
      es: "¿Cuánto tiempo toma desarrollar mi proyecto?",
      en: "How long does it take to build my project?",
    },
    answer: {
      es: "Una landing page está lista en 1 a 2 semanas; un e-commerce o sistema a medida, entre 4 y 8 semanas; y los proyectos de automatización con IA dependen del alcance. En la propuesta definimos un cronograma con hitos y fechas concretas, y cada semana te mostramos avances reales.",
      en: "A landing page is ready in 1 to 2 weeks; an e-commerce store or custom system takes 4 to 8 weeks; AI automation projects depend on scope. The proposal includes a timeline with concrete milestones and dates, and we show you real progress every week.",
    },
  },
  {
    question: { es: "¿Cómo es la forma de pago?", en: "How does payment work?" },
    answer: {
      es: "Trabajamos con un esquema 50/50: 50% al iniciar y 50% al entregar. En proyectos grandes dividimos los pagos por hitos. Aceptamos transferencia bancaria y QR en Bolivia, y Wise, PayPal o tarjeta para clientes internacionales.",
      en: "We work 50/50: 50% to kick off and 50% on delivery. For larger projects we split payments by milestone. We accept bank transfer and QR in Bolivia, and Wise, PayPal or card for international clients.",
    },
  },
  {
    question: { es: "¿El código y el diseño son míos?", en: "Do I own the code and design?" },
    answer: {
      es: "Sí, al 100%. Al finalizar te transferimos el repositorio, los accesos a la infraestructura, los archivos de diseño y la documentación técnica. Sin licencias ocultas ni dependencia de nosotros.",
      en: "Yes, 100%. When we finish, we hand over the repository, infrastructure access, design files and technical documentation. No hidden licenses and no lock-in.",
    },
  },
  {
    question: { es: "¿Qué pasa después del lanzamiento?", en: "What happens after launch?" },
    answer: {
      es: "Todos los paquetes incluyen soporte post-lanzamiento (15, 30 o 90 días según el plan). Después puedes sumar un plan de mantenimiento mensual para actualizaciones, monitoreo y nuevas funcionalidades.",
      en: "Every package includes post-launch support (15, 30 or 90 days depending on the plan). After that, you can add a monthly maintenance plan for updates, monitoring and new features.",
    },
  },
  {
    question: {
      es: "¿Trabajan con clientes fuera de Bolivia?",
      en: "Do you work with clients outside Bolivia?",
    },
    answer: {
      es: "Sí. Trabajamos de forma remota con clientes de Latinoamérica, Norteamérica y Europa, en español o inglés, y nos adaptamos a tu zona horaria para reuniones y demos.",
      en: "Yes. We work remotely with clients across Latin America, North America and Europe, in Spanish or English, and adapt to your time zone for meetings and demos.",
    },
  },
  {
    question: {
      es: "¿Puedo empezar con algo pequeño y crecer después?",
      en: "Can I start small and grow later?",
    },
    answer: {
      es: "Totalmente. Diseñamos cada proyecto con una arquitectura que permite escalar: puedes empezar con una landing y sumar tienda, panel administrativo o agentes de IA sin rehacer lo construido.",
      en: "Absolutely. We design every project on an architecture that scales: you can start with a landing page and add a store, admin dashboard or AI agents without rebuilding what's there.",
    },
  },
];
