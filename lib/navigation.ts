import { SUPPORTED_LANGUAGES } from "./i18n/config";
import type { LanguageConfig } from "./i18n/types";

export type NavGroup = "metals" | "company";

export type NavItemId = "gold" | "silver" | "about" | "news";

export type NavItem = {
  id: NavItemId;
  label: string;
  href: string;
  group: NavGroup;
  /** Set true once the destination route exists so Next.js can prefetch safely. */
  implemented?: boolean;
};

export type AccountMenuOption = {
  id: "personal" | "business";
  label: string;
  href: string;
};

export type LanguageOption = LanguageConfig;

export const BRAND_NAV_WORDMARK = "GoldCitizens";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: "gold", label: "Buy Gold", href: "/gold", group: "metals", implemented: true },
  { id: "silver", label: "Buy Silver", href: "/silver", group: "metals", implemented: false },
  { id: "about", label: "About Us", href: "/about", group: "company", implemented: false },
  { id: "news", label: "News", href: "/news", group: "company", implemented: false },
];

export const ACCOUNT_DROPDOWN_ITEMS: ReadonlyArray<AccountMenuOption> = [
  { id: "personal", label: "Personal Account", href: "/" },
  { id: "business", label: "Business Account", href: "/business" },
];

export const AUTH_NAV_ITEMS = {
  login: {
    id: "login",
    label: "Log In",
    href: "/login",
    group: "company",
    implemented: true,
  },
  openAccount: {
    id: "open-account",
    label: "Open an Account",
    href: "/open-account",
    group: "company",
    implemented: true,
  },
};

/**
 * Existing registration route destinations per customer account type.
 */
export const ACCOUNT_REGISTRATION_HREFS = {
  personal: `${AUTH_NAV_ITEMS.openAccount.href}?type=personal`,
  business: `${AUTH_NAV_ITEMS.openAccount.href}?type=business`,
} as const;

export const LANGUAGE_OPTIONS: ReadonlyArray<LanguageOption> = SUPPORTED_LANGUAGES;
