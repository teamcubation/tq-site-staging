// Mapa de rutas localizadas. Los segmentos de nivel superior se traducen;
// los slugs de programa (marca) NO se traducen (starter-ai, booster-ai, …).
import { locales, type Locale } from "./config";

export interface RutaLoc {
  path: string;
  label: string;
}

/** Páginas principales: path + label de navegación por idioma. */
export const rutas: Record<string, Record<Locale, RutaLoc>> = {
  home: {
    es: { path: "/", label: "Inicio" },
    "es-es": { path: "/es-es/", label: "Inicio" },
    en: { path: "/en/", label: "Home" },
    pt: { path: "/pt/", label: "Início" },
  },
  metodologia: {
    es: { path: "/metodologia/", label: "Metodología" },
    "es-es": { path: "/es-es/metodologia/", label: "Metodología" },
    en: { path: "/en/methodology/", label: "Methodology" },
    pt: { path: "/pt/metodologia/", label: "Metodologia" },
  },
  servicios: {
    es: { path: "/servicios/", label: "Servicios" },
    "es-es": { path: "/es-es/servicios/", label: "Servicios" },
    en: { path: "/en/services/", label: "Services" },
    pt: { path: "/pt/servicos/", label: "Serviços" },
  },
  teamboarding: {
    es: { path: "/teamboarding/", label: "Teamboarding" },
    "es-es": { path: "/es-es/teamboarding/", label: "Teamboarding" },
    en: { path: "/en/teamboarding/", label: "Teamboarding" },
    pt: { path: "/pt/teamboarding/", label: "Teamboarding" },
  },
  casos: {
    es: { path: "/casos/", label: "Clientes" },
    "es-es": { path: "/es-es/casos/", label: "Clientes" },
    en: { path: "/en/clients/", label: "Clients" },
    pt: { path: "/pt/clientes/", label: "Clientes" },
  },
  nosotros: {
    es: { path: "/nosotros/", label: "Nosotros" },
    "es-es": { path: "/es-es/nosotros/", label: "Nosotros" },
    en: { path: "/en/about/", label: "About" },
    pt: { path: "/pt/sobre/", label: "Sobre" },
  },
  contacto: {
    es: { path: "/contacto/", label: "Contacto" },
    "es-es": { path: "/es-es/contacto/", label: "Contacto" },
    en: { path: "/en/contact/", label: "Contact" },
    pt: { path: "/pt/contato/", label: "Contato" },
  },
  // Fuera de la navegación principal y del pie: se enlaza desde Nosotros y Servicios.
  prensa: {
    es: { path: "/prensa/", label: "Prensa" },
    "es-es": { path: "/es-es/prensa/", label: "Prensa" },
    en: { path: "/en/press/", label: "Press" },
    pt: { path: "/pt/imprensa/", label: "Imprensa" },
  },
};

/** Blog (WordPress servido en /blog del mismo dominio vía CloudFront, solo en ES y EN):
 *  cada idioma va a su versión; ES de España va al español y PT, que no tiene, al inglés. */
export const blogUrl: Record<Locale, string> = {
  es: "/blog/",
  "es-es": "/blog/",
  en: "/blog/en/",
  pt: "/blog/en/",
};

/** Asegura la barra final: es la URL canónica (sin ella GitHub Pages responde con un 301). */
export const conBarra = (path: string) => (path.endsWith("/") ? path : `${path}/`);

/** Base de la sección de servicios por idioma (para armar las URLs de programa). */
export const basesServicios: Record<Locale, string> = {
  es: "/servicios",
  "es-es": "/es-es/servicios",
  en: "/en/services",
  pt: "/pt/servicos",
};

/** Devuelve el path localizado de una página principal. */
export function ruta(key: string, locale: Locale): string {
  return rutas[key]?.[locale]?.path ?? "/";
}

/** URL de un programa (slug de marca, sin traducir) en un idioma. */
export function rutaPrograma(slug: string, locale: Locale): string {
  const s = slug.replace("/servicios/", "");
  return conBarra(`${basesServicios[locale]}/${s}`);
}

/** Path de una página principal en cada idioma (selector de idioma y hreflang). */
export function traducciones(key: string): Record<Locale, string> {
  return Object.fromEntries(locales.map((l) => [l, ruta(key, l)])) as Record<Locale, string>;
}

/** URL de un programa en cada idioma (selector de idioma y hreflang). */
export function traduccionesPrograma(slug: string): Record<Locale, string> {
  return Object.fromEntries(locales.map((l) => [l, rutaPrograma(slug, l)])) as Record<Locale, string>;
}
