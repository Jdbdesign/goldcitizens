import type { LocaleCode, Translations } from "../types";
import { ar } from "./ar";
import { de } from "./de";
import { en } from "./en";
import { fr } from "./fr";
import { nl } from "./nl";

export const DICTIONARIES: Readonly<Record<LocaleCode, Translations>> = {
  en,
  de,
  fr,
  nl,
  ar,
};
