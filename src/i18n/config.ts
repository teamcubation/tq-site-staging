// Configuración i18n — ES (Latinoamérica) es el idioma raíz, sin prefijo; ES de España va en
// /es-es/, EN en /en/ y PT (Brasil) en /pt/. El orden es el del selector de idioma.

export const locales = ["es", "es-es", "en", "pt"] as const;
export const defaultLocale = "es";

export type Locale = (typeof locales)[number];

/** Código BCP 47 de cada idioma (lang del <html> y hreflang). El español de Latinoamérica queda
 *  como "es" genérico: es el que ven los hispanohablantes de cualquier país salvo España. */
export const langTag: Record<Locale, string> = { es: "es", "es-es": "es-ES", en: "en", pt: "pt" };

/** Extrae el locale del pathname. Raíz sin prefijo => 'es'. */
export function getLocaleFromUrl(url: URL): Locale {
  const [, seg] = url.pathname.split("/");
  return (locales as readonly string[]).includes(seg)
    ? (seg as Locale)
    : defaultLocale;
}

/** Antepone el prefijo de idioma a una ruta ('es' no lleva prefijo). */
export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return locale === defaultLocale ? clean : `/${locale}${clean}`;
}
