"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { en } from "./en";
import { es, type Dictionary } from "./es";
import { defaultLocale, isLocale, LOCALE_STORAGE_KEY, type Locale, type Localized } from "./config";

const dictionaries: Record<Locale, Dictionary> = { es, en };

/* ── Store externo mínimo (localStorage + navegador) ───────────────── */

const listeners = new Set<() => void>();

function readLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(stored)) return stored;
  } catch {
    /* localStorage no disponible (modo privado, etc.) */
  }
  const nav = (window.navigator.language || "").toLowerCase();
  return nav.startsWith("es") ? "es" : "en";
}

function writeLocale(locale: Locale) {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    /* ignore */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getServerSnapshot = (): Locale => defaultLocale;

/* ── Contexto ──────────────────────────────────────────────────────── */

type I18nContextValue = {
  locale: Locale;
  t: Dictionary;
  setLocale: (locale: Locale) => void;
  /** Elige el valor del idioma activo de un objeto `{ es, en }`. */
  l: <T>(value: Localized<T>) => T;
};

const I18nContext = createContext<I18nContextValue | null>(null);

const SWITCH_FADE_MS = 200;

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(subscribe, readLocale, getServerSnapshot);

  // Sincroniza <html lang> y libera el contenido oculto por el script de arranque.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.removeAttribute("data-i18n-pending");
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      const root = document.documentElement;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        writeLocale(next);
        return;
      }
      // Crossfade suave: oculta → cambia idioma → muestra.
      root.setAttribute("data-locale-switching", "");
      window.setTimeout(() => {
        writeLocale(next);
        window.requestAnimationFrame(() => root.removeAttribute("data-locale-switching"));
      }, SWITCH_FADE_MS);
    },
    [locale],
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      t: dictionaries[locale],
      setLocale,
      l: <T,>(v: Localized<T>) => v[locale],
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n debe usarse dentro de <I18nProvider>");
  return ctx;
}

/** Interpola marcadores `{clave}` en un texto. */
export function format(template: string, values: Record<string, string>) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
