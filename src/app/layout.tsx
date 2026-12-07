import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { localeBootstrapScript } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { Providers } from "@/components/providers";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";

/** Títulos: serif editorial, sobria y elegante. */
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

/** Texto e interfaz. */
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

/** Etiquetas y detalles técnicos. */
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const defaultTitle = "Manta Software — Software ágil. Resultados reales.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description.es,
  applicationName: siteConfig.name,
  keywords: [
    "desarrollo de software",
    "agencia de software Bolivia",
    "desarrollo web Cochabamba",
    "e-commerce pagos QR",
    "sistemas a medida",
    "automatización con IA",
    "agentes de WhatsApp",
    "Next.js",
    "software development agency",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_BO",
    alternateLocale: ["en_US"],
    url: "/",
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description.es,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description.es,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#0B0C0F",
  colorScheme: "dark",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.svg`,
  email: siteConfig.email,
  description: siteConfig.description.es,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cochabamba",
    addressCountry: "BO",
  },
  areaServed: "Worldwide",
  sameAs: Object.values(siteConfig.socials),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={cn(instrumentSerif.variable, geist.variable, geistMono.variable, "antialiased")}
      suppressHydrationWarning
    >
      <head>
        {/* Resuelve el idioma antes del primer pintado (ver src/i18n/config.ts). */}
        <script dangerouslySetInnerHTML={{ __html: localeBootstrapScript }} />
        {/* Sin JavaScript: el contenido animado se muestra directamente. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body className="min-h-dvh overflow-x-clip bg-canvas">
        <Providers>
          <ScrollProgress />
          <Navbar />
          <main id="main" className="i18n-fade relative">
            {children}
          </main>
          <Footer />
          <WhatsAppFab />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
