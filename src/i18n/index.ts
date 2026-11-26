import { es } from "./es";
import { en } from "./en";
import type { Lang, Translations } from "./types";

export type { Lang, Translations };

export const DEFAULT_LANG: Lang = "es";
export const SUPPORTED_LANGS: Lang[] = ["es", "en"];

const dictionaries: Record<Lang, Translations> = {
  es,
  en,
};

export function getTranslations(lang: Lang = DEFAULT_LANG): Translations {
  return dictionaries[lang] ?? dictionaries[DEFAULT_LANG];
}

export function getLangFromPath(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "es";
}

/**
 * Strips a leading `/en` prefix and normalizes to a leading-slash path.
 */
function stripLangPrefix(pathname: string): string {
  if (pathname === "/en" || pathname === "/en/") {
    return "/";
  }
  if (pathname.startsWith("/en/")) {
    return pathname.slice(3);
  }
  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

/**
 * Maps any current route to its equivalent route in `targetLang`.
 * Examples:
 * - getAlternateUrl("/", "en") -> "/en/"
 * - getAlternateUrl("/en/", "es") -> "/"
 * - getAlternateUrl("/portfolio/said", "en") -> "/en/portfolio/said"
 * - getAlternateUrl("/en/portfolio/said", "es") -> "/portfolio/said"
 */
export function getAlternateUrl(pathname: string, targetLang: Lang): string {
  const basePath = stripLangPrefix(pathname);
  if (targetLang === DEFAULT_LANG) {
    return basePath;
  }
  return basePath === "/" ? `/${targetLang}/` : `/${targetLang}${basePath}`;
}

/**
 * Builds a localized path for internal navigation (supports optional hash).
 */
export function getLocalizedPath(path: string, lang: Lang): string {
  const [rawPath, hash] = path.split("#");
  const normalized = getAlternateUrl(rawPath || "/", lang);
  return hash ? `${normalized}#${hash}` : normalized;
}
