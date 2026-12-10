// Integración de Astro: al terminar el build revisa las páginas de español de España (docs/es-es/).
// Falla si quedó una forma de usted o una palabra de Latinoamérica que en España se dice de otra
// manera (el sitio raíz, en español de Latinoamérica, trata de usted; /es-es/ tutea), o si un enlace
// interno sale de /es-es/ (salvo el selector de idioma, el blog, los textos legales y los archivos).
// Mira el texto visible, los atributos que se leen (alt, title, aria-label, placeholder, content) y
// el JSON-LD. Los titulares de prensa son títulos reales de artículos y quedan como se publicaron.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

function* archivosHtml(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const ruta = join(dir, e.name);
    if (e.isDirectory()) yield* archivosHtml(ruta);
    else if (e.name.endsWith(".html")) yield ruta;
  }
}

// Palabras completas (sin distinguir mayúsculas), con la forma que conviene usar en España.
const PROHIBIDAS = [
  [/usted(es)?/, "tú"],
  [/contáctenos|conozca|explore|elija|escríbanos|descubra|solicite|aproveche|cuéntenos|déjenos|consulte|comuníquese|conversemos/, "imperativo con tú"],
  [/agend(ar|e|en|á|amos|ado|ada|ados|adas|ó)/, "reservar, concertar o programar"],
  [/capacita(ción|ciones|r|mos|do|da|dos|das)/, "formación o formar"],
  [/relev(ar|a|an|amos|amiento|amientos|ado|ada|ados|adas|ó)/, "analizar o análisis"],
  [/duplas?/, "pareja"],
  [/report(es?|ar|a|an|amos)/, "informe o informar"],
  [/costos?|sin costo/, "coste o gratuito"],
  [/licenciamiento/, "licencias"],
  [/computadoras?|celular(es)?|laptops?|notebooks?/, "ordenador, móvil o portátil"],
  [/tableros?/, "panel"],
  [/cupos?/, "plaza"],
  [/postula(r|rse|ción|ciones)|pasantías?|egresad(o|a|os|as)/, "candidatura, prácticas o titulado"],
  [/videos?/, "vídeo"],
  [/acá|chequea(r)?|aplicativos?/, "aquí, comprobar o aplicación"],
  [/vos|podés|tenés|querés|sabés/, "tú"],
  [/horas hábiles/, "horas laborables"],
  [/cross área/, "transversal"],
  [/dedicación completa/, "jornada completa"],
  [/de concreto/, "de hormigón"],
].map(([re, sugerencia]) => [new RegExp(`(?<!\\p{L})(?:${re.source})(?!\\p{L})`, "giu"), sugerencia]);

// Prefijos de enlaces internos que pueden salir de /es-es/: se comparten entre idiomas.
const ENLACES_COMPARTIDOS = ["/es-es/", "/blog/", "/privacy-policy/", "/terms/", "/_astro/", "/brand/", "/og/", "/media/"];

const decodificar = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");

/** Texto que se lee de la página: el visible, los atributos legibles y el JSON-LD. */
function textoLegible(html) {
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  let cuerpo = html
    .replace(/<script\b[\s\S]*?<\/script>/g, " ")
    .replace(/<style\b[\s\S]*?<\/style>/g, " ")
    // Titulares de prensa (títulos reales de los artículos) y el selector de idioma.
    .replace(/<(h3|a|span)\b[^>]*class="(nota__titulo|arch__titulo|arch__extra-texto)"[^>]*>[\s\S]*?<\/\1>/g, " ")
    .replace(/<ul class="lang__menu"[\s\S]*?<\/ul>/g, " ");
  const atributos = [...cuerpo.matchAll(/\s(?:alt|title|aria-label|placeholder|content)="([^"]*)"/g)].map((m) => m[1]);
  cuerpo = cuerpo.replace(/<[^>]+>/g, " ");
  return decodificar([cuerpo, ...atributos, ...jsonLd].join("\n"));
}

export default function checkEsEs() {
  return {
    name: "check-es-es",
    hooks: {
      "astro:build:done": ({ dir, logger }) => {
        const raiz = fileURLToPath(dir);
        const carpeta = join(raiz, "es-es");
        if (!existsSync(carpeta)) throw new Error("check-es-es: no se generó docs/es-es/");
        const problemas = [];
        let paginas = 0;
        for (const archivo of archivosHtml(carpeta)) {
          paginas++;
          const pagina = "/" + relative(raiz, archivo).replace(/index\.html$/, "");
          const html = readFileSync(archivo, "utf8");
          // Los titulares de prensa no se revisan: el JSON-LD de Prensa los repite (ItemList).
          const texto = textoLegible(html).replace(/"@type":"ItemList"[\s\S]*?\]\}/g, " ");
          for (const [re, sugerencia] of PROHIBIDAS) {
            for (const m of texto.matchAll(re)) {
              const contexto = texto.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40).replace(/\s+/g, " ").trim();
              problemas.push(`${pagina}: «${m[0]}» (usar ${sugerencia}): …${contexto}…`);
            }
          }
          for (const m of html.matchAll(/<a\b([^>]*)>/g)) {
            const attrs = m[1];
            const href = attrs.match(/\shref="([^"]*)"/)?.[1];
            if (!href || !href.startsWith("/") || /\srole="menuitem"/.test(attrs)) continue;
            if (!ENLACES_COMPARTIDOS.some((p) => href.startsWith(p))) problemas.push(`${pagina}: enlace interno fuera de /es-es/: ${href}`);
          }
        }
        if (problemas.length) {
          throw new Error(`check-es-es: ${problemas.length} problema(s) en las páginas de España:\n${problemas.join("\n")}`);
        }
        logger.info(`es-es: ${paginas} páginas sin usted, sin vocabulario de Latinoamérica y con los enlaces dentro de /es-es/.`);
      },
    },
  };
}
