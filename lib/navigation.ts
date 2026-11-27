export type NavItem = {
  id: string;
  label: string;
  href: string;
  /** Set true once the destination route exists so Next.js can prefetch safely. */
  implemented?: boolean;
};

export type LanguageOption = {
  code: "EN" | "DE" | "FR" | "NL";
  label: string;
  htmlLang: string;
};

export const BRAND_NAV_WORDMARK = "GoldCitizens";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: "gold", label: "Gold", href: "/gold", implemented: false },
  { id: "silver", label: "Silver", href: "/silver", implemented: false },
  { id: "platinum", label: "Platinum", href: "/platinum", implemented: false },
  { id: "about", label: "About", href: "/about", implemented: false },
  { id: "knowledge-base", label: "Knowledge Base", href: "/knowledge-base", implemented: false },
  { id: "news", label: "News", href: "/news", implemented: false },
];

export const AUTH_NAV_ITEMS = {
  login: {
    id: "login",
    label: "Log In",
    href: "/login",
    implemented: false,
  } satisfies NavItem,
  openAccount: {
    id: "open-account",
    label: "Open an Account",
    href: "/open-account",
    implemented: false,
  } satisfies NavItem,
};

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: "EN", label: "English", htmlLang: "en" },
  { code: "DE", label: "Deutsch", htmlLang: "de" },
  { code: "FR", label: "Français", htmlLang: "fr" },
  { code: "NL", label: "Nederlands", htmlLang: "nl" },
];
