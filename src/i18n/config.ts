export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

/** Clave de localStorage donde se guarda la preferencia de idioma. */
export const LOCALE_STORAGE_KEY = "manta-locale";

/** Valor traducible: un objeto con una entrada por idioma. */
export type Localized<T = string> = Record<Locale, T>;

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/**
 * Script que se ejecuta en <head> antes del primer pintado.
 * Resuelve el idioma (preferencia guardada → idioma del navegador) y,
 * si difiere del idioma por defecto con el que se prerenderizó el HTML,
 * oculta el contenido traducible hasta que React hidrata con el idioma correcto.
 * Así evitamos el "flash" de texto en el idioma equivocado sin perder el
 * prerender estático.
 *
 * Red de seguridad: si la app no hidrata en 3 s (JS bloqueado, chunk que no
 * carga, extensión que rompe la página…), marca `data-reveal-fallback` y el
 * CSS fuerza visibles todos los elementos animados (`[data-reveal]`).
 */
export const localeBootstrapScript = `(function(){try{var d=document.documentElement;setTimeout(function(){if(!d.hasAttribute("data-hydrated"))d.setAttribute("data-reveal-fallback","")},3000);var s=localStorage.getItem("${LOCALE_STORAGE_KEY}"),n=(navigator.language||"").toLowerCase(),l=(s==="es"||s==="en")?s:(n.indexOf("es")===0?"es":"en");d.lang=l;if(l!=="${defaultLocale}"){d.setAttribute("data-i18n-pending","");setTimeout(function(){d.removeAttribute("data-i18n-pending")},2500)}}catch(e){}})()`;
