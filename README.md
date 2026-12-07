# Manta Software — Sitio web oficial

Sitio bilingüe (ES / EN) de Manta Software: Next.js 16 (App Router + Turbopack), TypeScript estricto, Tailwind CSS v4, Framer Motion, Lenis y React Hook Form + Zod.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de producción (incluye chequeo de TypeScript)
npm run lint     # ESLint
```

## Editar contenido (sin tocar componentes)

| Qué quieres cambiar | Dónde |
| --- | --- |
| Email, WhatsApp, redes sociales, dominio, horario, rangos de precio, equipo | `src/config/site.ts` |
| Proyectos / casos de estudio | `src/data/projects.ts` |
| Paquetes, tabla comparativa y add-ons | `src/data/plans.ts` |
| Servicios del Bento Grid | `src/data/services.ts` |
| Preguntas frecuentes | `src/data/faq.ts` |
| "Situaciones que resolvemos" (home) | `src/data/situations.ts` |
| Textos de la interfaz | `src/i18n/es.ts` y `src/i18n/en.ts` |

- Los datos traducibles usan la forma `{ es: "…", en: "…" }`.
- `en.ts` está tipado con la forma de `es.ts`: si falta una clave, `npm run build` falla.
- **Proyectos:** los 4 casos incluidos son **datos de ejemplo** (cifras y resultados ilustrativos). Reemplázalos antes de publicar. Para usar capturas reales, añade `cover: "/projects/mi-captura.jpg"` (archivo en `/public/projects/`); sin `cover` se muestra el mockup vectorial.
- **Equipo:** pon las fotos en `/public/team/` y la ruta en `photo`.

## Logo

- `<MantaLogo />` (`src/components/brand/manta-logo.tsx`) usa la silueta vectorial trazada del logo oficial (`manta-mark.tsx`, un solo trazo que puede "dibujarse" animado).
- Para usar el SVG final: reemplaza `/public/logo.svg` y en `site.ts` define `brand.logoSrc: "/logo.svg"`.
- Favicon: `src/app/icon.svg` · Apple: `src/app/apple-icon.png` · Imagen para redes: `src/app/opengraph-image.jpg`.

## Formulario de contacto

`POST /api/contact` valida con el mismo schema Zod del formulario (`src/lib/contact-schema.ts`) y entrega la solicitud al primer proveedor configurado. Copia `.env.example` a `.env.local`:

- **Resend:** `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (+ `CONTACT_FROM_EMAIL` con dominio verificado).
- **Webhook:** `CONTACT_WEBHOOK_URL` (n8n, Make, Zapier, Slack…).
- Sin proveedor: en desarrollo la solicitud se imprime en consola; en producción la API responde `503` y el formulario ofrece enviarla por WhatsApp.

El formulario preselecciona el paquete con `/contacto?plan=starter|growth|scale|custom` y precompleta el mensaje con `?ref=<slug-del-proyecto>`.

## Arquitectura

```
src/
├─ app/                 Rutas (App Router), metadata, sitemap, robots, manifest, API
├─ components/
│  ├─ brand/            MantaMark (trazo SVG), AnimatedManta, MantaLogo
│  ├─ layout/           Navbar, MobileMenu, LanguageSwitcher, Footer, ScrollProgress, WhatsAppFab
│  ├─ ui/               Button (magnético), SpotlightCard, Reveal, Accordion, iconos sociales
│  ├─ mockups/          Mockups HTML/CSS escalables de los proyectos
│  ├─ projects/         ProjectCard, ProjectVisual
│  └─ sections/         Secciones por página (home, services, projects, about, contact, shared)
├─ config/site.ts       Configuración central
├─ data/                Contenido editable
├─ i18n/                Diccionarios tipados + provider
└─ lib/                 Utilidades, curvas de animación, schema de contacto, WhatsApp
```

### Decisiones técnicas

- **Cache Components** activado: todas las páginas se prerenderizan estáticas; solo `/api/contact` es dinámica.
- **i18n sin rutas:** el idioma vive en `localStorage` (o se detecta del navegador). Un script en `<head>` lo resuelve antes del primer pintado para evitar el "flash" de idioma; el cambio ES ↔ EN hace un crossfade.
- **Animaciones:** solo `transform` y `opacity`. Las entradas sobre el pliegue usan CSS puro (visibles antes de hidratar, mejor LCP); el resto usa Framer Motion con `whileInView`. Se respeta `prefers-reduced-motion`.
- **Mockups:** diseñados a un ancho "virtual" y escalados con container queries (`.mockup-root` en `globals.css`), sin imágenes.
- **Hero "Del caos al sistema":** escena fija (sticky) donde piezas sueltas se ordenan en un panel al hacer scroll. El panel es HTML real; el desorden es solo un desplazamiento controlado por `--t` (ver `.assemble` en `globals.css`). Sin JavaScript o con movimiento reducido se muestra ordenado.
