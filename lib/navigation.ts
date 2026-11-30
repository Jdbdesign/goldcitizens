export type NavGroup = "metals" | "company";

export type NavItem = {
  id: string;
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

export type LanguageOption = {
  code: "EN" | "DE" | "FR" | "NL";
  label: string;
  htmlLang: string;
};

export const BRAND_NAV_WORDMARK = "GoldCitizens";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: "gold", label: "Buy Gold", href: "/gold", group: "metals", implemented: false },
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
    implemented: false,
  } satisfies NavItem,
  openAccount: {
    id: "open-account",
    label: "Open an Account",
    href: "/open-account",
    group: "company",
    implemented: false,
  } satisfies NavItem,
};

/**
 * Existing registration route destinations per customer account type.
 */
export const ACCOUNT_REGISTRATION_HREFS = {
  personal: `${AUTH_NAV_ITEMS.openAccount.href}?type=personal`,
  business: `${AUTH_NAV_ITEMS.openAccount.href}?type=business`,
} as const;

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: "EN", label: "English", htmlLang: "en" },
  { code: "DE", label: "Deutsch", htmlLang: "de" },
  { code: "FR", label: "Français", htmlLang: "fr" },
  { code: "NL", label: "Nederlands", htmlLang: "nl" },
];
