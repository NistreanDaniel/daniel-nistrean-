import { en } from "./en";
import { ro } from "./ro";
import type { CvContent, Locale } from "./types";

export const dictionaries: Record<Locale, CvContent> = { en, ro };

export function getContent(locale: Locale): CvContent {
  return dictionaries[locale];
}

export { locales, isLocale } from "./types";
export type { Locale, CvContent } from "./types";
