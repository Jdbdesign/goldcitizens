export const CONSENT_KEY = "gc_cookie_consent";
export const CONSENT_EVENT = "gc:consent-changed";
export const OPEN_COOKIE_SETTINGS = "gc:open-cookie-settings";
const MAX_AGE = 180 * 24 * 60 * 60 * 1000;

export type CookieConsent = {
  version: 1;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  savedAt: number;
};

/** Optional integrations must check this before loading or sending any events. */
export function readCookieConsent(): CookieConsent | null {
  if (typeof window === "undefined") return null;
  try {
    const value = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null");
    if (value?.version !== 1 || value.necessary !== true ||
      typeof value.analytics !== "boolean" || typeof value.marketing !== "boolean" ||
      typeof value.savedAt !== "number" || !Number.isFinite(value.savedAt) ||
      value.savedAt > Date.now() || Date.now() - value.savedAt >= MAX_AGE) return null;
    return value;
  } catch {
    return null;
  }
}

export function saveCookieConsent(analytics: boolean, marketing: boolean): boolean {
  const consent: CookieConsent = { version: 1, necessary: true, analytics, marketing, savedAt: Date.now() };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
  } catch {
    return false;
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: consent }));
  return true;
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS));
}
