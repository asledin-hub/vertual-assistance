import { ar } from "./ar";
import { en, type Dictionary } from "./en";
import { fr } from "./fr";
import type { Locale } from "./config";

const dictionaries: Record<Locale, Dictionary> = { en, ar, fr };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
