import type { LanguageConfig, LocaleCode } from "./types";

export const DEFAULT_LOCALE: LocaleCode = "en";
export const LANGUAGE_STORAGE_KEY = "gc_language";
export const LANGUAGE_COOKIE_KEY = "gc_lang";

export const SUPPORTED_LANGUAGES: ReadonlyArray<LanguageConfig> = [
  { code: "EN", locale: "en", label: "English", htmlLang: "en", dir: "ltr", intlLocale: "en-GB" },
  { code: "DE", locale: "de", label: "Deutsch", htmlLang: "de", dir: "ltr", intlLocale: "de-DE" },
  { code: "FR", locale: "fr", label: "Français", htmlLang: "fr", dir: "ltr", intlLocale: "fr-FR" },
  { code: "NL", locale: "nl", label: "Nederlands", htmlLang: "nl", dir: "ltr", intlLocale: "nl-NL" },
  { code: "AR", locale: "ar", label: "العربية", htmlLang: "ar", dir: "rtl", intlLocale: "ar-AE" },
];

export function isSupportedLocale(value: unknown): value is LocaleCode {
  return (
    value === "en" ||
    value === "de" ||
    value === "fr" ||
    value === "nl" ||
    value === "ar"
  );
}

export function getLanguageConfig(locale: LocaleCode): LanguageConfig {
  return (
    SUPPORTED_LANGUAGES.find((item) => item.locale === locale) ??
    SUPPORTED_LANGUAGES[0]
  );
}

export function formatLocalizedCurrency(
  amount: number,
  currency: "GBP" | "USD",
  intlLocale: string,
): string {
  const formatted = new Intl.NumberFormat(intlLocale, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return intlLocale.startsWith("ar") ? formatted.replace(/UK£/g, "£") : formatted;
}

export function formatLocalizedIntegerCurrency(
  amount: number,
  currency: "GBP" | "USD",
  intlLocale: string,
): string {
  const formatted = new Intl.NumberFormat(intlLocale, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  }).format(amount);
  return intlLocale.startsWith("ar") ? formatted.replace(/UK£/g, "£") : formatted;
}

export function formatLocalizedNumber(
  value: number,
  intlLocale: string,
  fractionDigits = 1,
): string {
  return new Intl.NumberFormat(intlLocale, {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

export function formatLocalizedPercent(
  value: number,
  intlLocale: string,
  fractionDigits = 2,
): string {
  const formatted = new Intl.NumberFormat(intlLocale, {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(Math.abs(value));
  const sign = value > 0.0001 ? "+" : value < -0.0001 ? "-" : "";
  return `${sign}${formatted}%`;
}

export function formatLocalizedShortDate(
  isoDate: string,
  intlLocale: string,
  includeYear = false,
): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return new Intl.DateTimeFormat(intlLocale, {
    day: "numeric",
    month: "short",
    ...(includeYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  }).format(d);
}

export function formatLocalizedMonthYear(
  isoDate: string,
  intlLocale: string,
): string {
  const d = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return new Intl.DateTimeFormat(intlLocale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

export function formatLocalizedUtcTime(
  iso: string | null,
  intlLocale: string,
  utcLabel: string,
): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  const timeStr = new Intl.DateTimeFormat(intlLocale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  }).format(date);
  return `${timeStr} ${utcLabel}`;
}
