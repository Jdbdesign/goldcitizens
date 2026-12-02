"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import {
  DEFAULT_LOCALE,
  getLanguageConfig,
  isSupportedLocale,
  LANGUAGE_COOKIE_KEY,
  LANGUAGE_STORAGE_KEY,
  SUPPORTED_LANGUAGES,
} from "./config";
import { DICTIONARIES } from "./dictionaries";
import type { LanguageConfig, LocaleCode, Translations } from "./types";

interface LanguageContextValue {
  locale: LocaleCode;
  language: LanguageConfig;
  dir: "ltr" | "rtl";
  isRtl: boolean;
  t: Translations;
  languages: ReadonlyArray<LanguageConfig>;
  setLocale: (next: LocaleCode) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readPersistedLocale(): LocaleCode {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isSupportedLocale(stored)) return stored;
  } catch {
    // Ignore storage access errors in restricted browsers.
  }

  try {
    const cookieMatch = document.cookie.match(
      new RegExp(`(?:^|;\\s*)${LANGUAGE_COOKIE_KEY}=([^;]+)`),
    );
    const cookieVal = cookieMatch ? decodeURIComponent(cookieMatch[1]) : null;
    if (isSupportedLocale(cookieVal)) return cookieVal;
  } catch {
    // Ignore cookie access errors.
  }

  return DEFAULT_LOCALE;
}

function persistLocale(locale: LocaleCode) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage access errors.
  }
  try {
    document.cookie = `${LANGUAGE_COOKIE_KEY}=${encodeURIComponent(locale)}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie errors.
  }
}

let currentLocale: LocaleCode =
  typeof window === "undefined" ? DEFAULT_LOCALE : readPersistedLocale();
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === LANGUAGE_STORAGE_KEY && isSupportedLocale(e.newValue)) {
      currentLocale = e.newValue;
      listeners.forEach((fn) => fn());
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getClientSnapshot(): LocaleCode {
  return currentLocale;
}

function getServerSnapshot(): LocaleCode {
  return DEFAULT_LOCALE;
}

function updateStoreLocale(next: LocaleCode) {
  if (!isSupportedLocale(next) || next === currentLocale) return;
  currentLocale = next;
  persistLocale(next);
  listeners.forEach((fn) => fn());
}

const emptySubscribe = () => () => {};
const DEFAULT_LANGUAGE = getLanguageConfig(DEFAULT_LOCALE);

function applyDocumentLocale(config: LanguageConfig, t: Translations, pathname: string | null) {
  const root = document.documentElement;
  root.lang = config.htmlLang;
  root.dir = config.dir;
  root.dataset.locale = config.locale;

  const isBusiness = Boolean(pathname?.startsWith("/business"));
  const isGold = Boolean(pathname?.startsWith("/gold"));
  const isSilver = Boolean(pathname?.startsWith("/silver"));
  const isAbout = Boolean(pathname?.startsWith("/about"));
  document.title = isBusiness
    ? t.meta.businessTitle
    : isGold
      ? t.meta.goldTitle
      : isSilver
        ? t.meta.silverTitle
        : isAbout
          ? t.meta.aboutTitle
          : t.meta.personalTitle;

  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) {
    descMeta.setAttribute(
      "content",
      isBusiness
        ? t.meta.businessDescription
        : isGold
          ? t.meta.goldDescription
          : isSilver
            ? t.meta.silverDescription
            : isAbout
              ? t.meta.aboutDescription
              : t.meta.personalDescription,
    );
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const locale = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  const language = useMemo(() => getLanguageConfig(locale), [locale]);
  const t = DICTIONARIES[locale];

  useEffect(() => {
    applyDocumentLocale(language, t, pathname);
    const frameId = window.requestAnimationFrame(() => {
      applyDocumentLocale(language, t, pathname);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [language, t, pathname]);

  const setLocale = useCallback((next: LocaleCode) => {
    updateStoreLocale(next);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      language,
      dir: language.dir,
      isRtl: language.dir === "rtl",
      t,
      languages: SUPPORTED_LANGUAGES,
      setLocale,
    }),
    [locale, language, t, setLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  // Ensures even late-streaming Suspense boundaries hydrate against SSR ("en") before switching to persisted locale.
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  return useMemo(() => {
    if (isHydrated) return ctx;
    return {
      locale: DEFAULT_LOCALE,
      language: DEFAULT_LANGUAGE,
      dir: DEFAULT_LANGUAGE.dir,
      isRtl: false,
      t: DICTIONARIES[DEFAULT_LOCALE],
      languages: SUPPORTED_LANGUAGES,
      setLocale: ctx.setLocale,
    };
  }, [isHydrated, ctx]);
}
