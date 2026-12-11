import { en } from "./en";
import { zh } from "./zh";
import type { SaleContent } from "./types";

/** To add a language: write its content file and list it here. */
const CONTENT = { en, zh } satisfies Record<string, SaleContent>;

export type Lang = keyof typeof CONTENT;

/** Served at /for-sale with no language prefix. */
export const DEFAULT_LANG: Lang = "en";
export const LANGS = Object.keys(CONTENT) as Lang[];

export function isLang(value: string): value is Lang {
  return Object.hasOwn(CONTENT, value);
}

export function getContent(lang: Lang): SaleContent {
  return CONTENT[lang];
}

/** `salePath("zh", "/teaser")` is `/zh/for-sale/teaser`. */
export function salePath(lang: Lang, page = ""): string {
  return `${lang === DEFAULT_LANG ? "" : `/${lang}`}/for-sale${page}`;
}

/** The language of a sale page, or null when the path is any other page. */
export function saleLangFromPath(pathname: string): Lang | null {
  const match = /^(?:\/([^/]+))?\/for-sale(?:\/|$)/.exec(pathname);
  if (!match) return null;
  const prefix = match[1] ?? DEFAULT_LANG;
  return isLang(prefix) ? prefix : null;
}
