export type NavGroup = "segment" | "metals" | "company";

export type NavItem = {
  id: string;
  label: string;
  href: string | null;
  group: NavGroup;
  /** Set true once the destination route exists so Next.js can prefetch safely. */
  implemented?: boolean;
};

export type LanguageOption = {
  code: "EN" | "DE" | "FR" | "NL";
  label: string;
  htmlLang: string;
};

export const BRAND_NAV_WORDMARK = "GoldCitizens";

/**
 * Future destination for the Business customer experience.
 * Keep null until a dedicated Business route is built so navigation never points
 * to a 404 or fabricated destination.
 */
export const BUSINESS_EXPERIENCE_HREF: string | null = null;

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  {
    id: "personal",
    label: "Personal",
    href: "/",
    group: "segment",
    implemented: true,
  },
  {
    id: "business",
    label: "Business",
    href: BUSINESS_EXPERIENCE_HREF,
    group: "segment",
    implemented: false,
  },
  { id: "gold", label: "Buy Gold", href: "/gold", group: "metals", implemented: false },
  { id: "silver", label: "Buy Silver", href: "/silver", group: "metals", implemented: false },
  {
    id: "platinum",
    label: "Buy Platinum",
    href: "/platinum",
    group: "metals",
    implemented: false,
  },
  { id: "about", label: "About", href: "/about", group: "company", implemented: false },
  { id: "news", label: "News", href: "/news", group: "company", implemented: false },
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

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: "EN", label: "English", htmlLang: "en" },
  { code: "DE", label: "Deutsch", htmlLang: "de" },
  { code: "FR", label: "Français", htmlLang: "fr" },
  { code: "NL", label: "Nederlands", htmlLang: "nl" },
];
