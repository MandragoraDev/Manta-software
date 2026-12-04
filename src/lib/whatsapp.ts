import { siteConfig } from "@/config/site";

/** Construye un enlace wa.me con mensaje prellenado. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
