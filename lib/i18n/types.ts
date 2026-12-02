export type LocaleCode = "en" | "de" | "fr" | "nl" | "ar";
export type LangCodeUpper = "EN" | "DE" | "FR" | "NL" | "AR";
export type TextDirection = "ltr" | "rtl";

export interface LanguageConfig {
  code: LangCodeUpper;
  locale: LocaleCode;
  label: string;
  htmlLang: string;
  dir: TextDirection;
  intlLocale: string;
}

export interface HeroStoryCopy {
  id: string;
  eyebrow: string;
  headline: string;
  description: string;
}

export interface Translations {
  meta: {
    personalTitle: string;
    personalDescription: string;
    businessTitle: string;
    businessDescription: string;
    goldTitle: string;
    goldDescription: string;
    silverTitle: string;
    silverDescription: string;
    aboutTitle: string;
    aboutDescription: string;
  };
  nav: {
    primaryAria: string;
    mobileAria: string;
    items: {
      gold: string;
      silver: string;
      about: string;
      news: string;
    };
    login: string;
    createAccount: string;
    openAccount: string;
    accountTypesAria: string;
    accountOptions: {
      personal: string;
      business: string;
    };
    languageLabel: string;
    languageAriaPrefix: string;
    selectLanguageAria: string;
    chooseLanguageAria: string;
    openMenuAria: string;
    closeMenuAria: string;
  };
  ticker: {
    regionAria: string;
    metals: {
      gold: string;
      silver: string;
      platinum: string;
    };
    perOz: string;
    unitLabel: string;
    live: string;
    unavailable: string;
    utcLabel: string;
    titleWithTime: string;
    titleDefault: string;
    unavailableFallback: string;
    priceTitleSuffix: string;
    priceUnavailableAria: string;
    lastUpdatedPrefix: string;
    trendUpAria: string;
    trendDownAria: string;
    trendFlatAria: string;
  };
  personalHero: {
    sectionAria: string;
    ctaLabel: string;
    states: readonly [HeroStoryCopy, HeroStoryCopy, HeroStoryCopy];
  };
  businessHero: {
    sectionAria: string;
    ctaLabel: string;
    states: readonly [HeroStoryCopy, HeroStoryCopy, HeroStoryCopy];
  };
  metalsShowcase: {
    heading: string;
    subtitle: string;
    items: {
      gold: { name: string; title: string; description: string; cta: string; alt: string };
      silver: { name: string; title: string; description: string; cta: string; alt: string };
      platinum: { name: string; title: string; description: string; cta: string; alt: string };
    };
  };
  saveMatters: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    cta: string;
    goalsAria: string;
    goals: {
      home: string;
      education: string;
      retirement: string;
      future: string;
    };
    phoneAlt: string;
  };
  whyChoose: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    features: {
      "market-intelligence": { title: string; description: string };
      "physical-ownership": { title: string; description: string };
      "protect-wealth": { title: string; description: string };
      "portfolio-management": { title: string; description: string };
    };
    gauge: {
      title: string;
      ariaPrefix: string;
      zones: {
        "STRONG SELL": string;
        SELL: string;
        NEUTRAL: string;
        BUY: string;
        "STRONG BUY": string;
      };
      arcLabels: {
        strongSellLine1: string;
        strongSellLine2: string;
        sell: string;
        neutral: string;
        buy: string;
        strongBuyLine1: string;
        strongBuyLine2: string;
      };
    };
    chart: {
      eyebrow: string;
      unavailable: string;
      loading: string;
      intervalAria: string;
      chartAriaPrefix: string;
      ranges: {
        "1W": string;
        "1M": string;
      };
      lowPrefix: string;
      highPrefix: string;
    };
  };
  ownership: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    benefitsAria: string;
    benefits: {
      "preserve-wealth": { title: string; description: string };
      "long-term-value": { title: string; description: string };
      "save-with-purpose": { title: string; description: string };
      "global-flexibility": { title: string; description: string };
    };
  };
  comparison: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    assetsAria: string;
    assetNames: {
      gold: string;
      silver: string;
      platinum: string;
      sp500: string;
      bitcoin: string;
    };
    unitLabels: {
      gbpOz: string;
      usdIndex: string;
      usdBtc: string;
    };
    hideAssetPrefix: string;
    showAssetPrefix: string;
    hideLineSuffix: string;
    showLineSuffix: string;
    rangesAria: string;
    scaleAria: string;
    ranges: {
      "1Y": string;
      "5Y": string;
      "10Y": string;
      "15Y": string;
      "20Y": string;
      MAX: string;
    };
    scale: {
      log: string;
      linear: string;
    };
    selectedAsset: string;
    latestPrice: string;
    returnBase100Suffix: string;
    periodHigh: string;
    periodLow: string;
    idxPrefix: string;
    ptsSuffix: string;
    unavailable: string;
    loading: string;
    chartAriaPrefix: string;
    milestonesAria: string;
    milestones: {
      "2008-09-01": string;
      "2011-08-01": string;
      "2014-10-01": string;
      "2020-03-01": string;
      "2024-09-01": string;
    };
    disclaimer: string;
  };
  whyInvest: {
    heading: string;
    subtitle: string;
    cta: string;
    cards: {
      "easy-to-own": { title: string; description: string; alt: string };
      "genuine-physical-bullion": { title: string; description: string; alt: string };
      "securely-stored": { title: string; description: string; alt: string };
      "certified-purity-quality": { title: string; description: string; alt: string };
    };
  };
  howItWorks: {
    promoAria: string;
    promoEyebrow: string;
    promoHeading: string;
    promoDescription: string;
    promoCta: string;
    promoAlt: string;
    eyebrow: string;
    heading: string;
    subtitle: string;
    stepBadgePrefix: string;
    steps: {
      "01": { number: string; label: string; title: string; description: string; alt: string };
      "02": { number: string; label: string; title: string; description: string; alt: string };
      "03": { number: string; label: string; title: string; description: string; alt: string };
    };
  };
  openAccount: {
    headingLine1: string;
    headingLine2: string;
    description: string;
    cta: string;
  };
  businessTreasury: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    headingLine3: string;
    description: string;
    primaryCta: string;
    primarySoonTitle: string;
    secondaryCta: string;
    secondarySoonTitle: string;
  };
  strategicAdvantage: {
    eyebrow: string;
    heading: string;
    cards: {
      "diversify-protect": { title: string; description: string };
      "convert-flexibility": { title: string; description: string };
      "secure-transparent": { title: string; description: string };
      "global-business-access": { title: string; description: string };
    };
  };
  businessHow: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    steps: {
      "open-account": { title: string; description: string };
      "fund-buy": { title: string; description: string };
      "manage-deploy": { title: string; description: string };
    };
  };
  globalMarkets: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    pinsAria: string;
    imgAlt: string;
    markets: {
      uae: string;
      canada: string;
      nigeria: string;
      uk: string;
      usa: string;
    };
  };
  valueBanner: {
    headingLine1: string;
    headingLine2: string;
    description: string;
    bgAlt: string;
    primaryCta: string;
    primarySoonTitle: string;
    secondaryCta: string;
    secondarySoonTitle: string;
  };
  footer: {
    ariaLabel: string;
    brandDesc: string;
    contactsAria: string;
    phoneText: string;
    socialsAria: string;
    socialOnPrefix: string;
    legalAria: string;
    copyright: string;
    backToTopAria: string;
    groups: {
      buying: {
        heading: string;
        links: {
          "buy-gold": string;
          "buy-silver": string;
          "buy-platinum": string;
          "how-to-buy": string;
          "pricing-rates": string;
        };
      };
      selling: {
        heading: string;
        links: {
          "sell-gold": string;
          "sell-silver": string;
          "sell-platinum": string;
          "how-to-sell": string;
          "request-valuation": string;
        };
      };
      about: {
        heading: string;
        links: {
          "our-story": string;
          "why-goldcitizens": string;
          "security-storage": string;
          "news-insights": string;
          contact: string;
        };
      };
      "customer-care": {
        heading: string;
        links: {
          "contact-us": string;
          "help-centre": string;
          faqs: string;
          "account-support": string;
          "delivery-collection": string;
        };
      };
    };
    policies: {
      privacy: string;
      terms: string;
      cookies: string;
      environmental: string;
      slavery: string;
      disclaimer: string;
    };
  };
  buyGold: {
    hero: {
      sectionAria: string;
      eyebrow: string;
      heading: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
    };
    whyOwnGold: {
      imageAlt: string;
      eyebrow: string;
      heading: string;
      description: string;
      benefitsAria: string;
      benefits: {
        storeOfValue: { title: string; description: string };
        scarceAsset: { title: string; description: string };
        wealthDiversifier: { title: string; description: string };
      };
    };
    solutions: {
      eyebrow: string;
      heading: string;
      description: string;
      personal: {
        eyebrow: string;
        heading: string;
        description: string;
        cta: string;
      };
      business: {
        eyebrow: string;
        heading: string;
        description: string;
        cta: string;
      };
    };
    chooseGold: {
      imageAlt: string;
      eyebrow: string;
      heading: string;
      description: string;
      featuresAria: string;
      features: {
        bullionBars: { title: string; description: string };
        lbmaRefiners: { title: string; description: string };
        transparentPricing: { title: string; description: string };
      };
    };
    secureStorage: {
      imageAlt: string;
      eyebrow: string;
      heading: string;
      description: string;
      benefitsAria: string;
      benefits: {
        secureStorage: { title: string; description: string };
        insuranceCover: { title: string; description: string };
        clearDocumentation: { title: string; description: string };
      };
    };
    quality: {
      imageAlt: string;
      eyebrow: string;
      heading: string;
      description: string;
      listAria: string;
      checklist: [string, string, string, string, string];
    };
    faq: {
      eyebrow: string;
      heading: string;
      description: string;
      items: ReadonlyArray<{
        id: string;
        question: string;
        answer: string;
      }>;
    };
  };
  buySilver: {
    hero: {
      eyebrow: string;
      heading: string;
      description: string;
      actionsAria: string;
      primaryCta: string;
      secondaryCta: string;
    };
    whySilver: {
      imageAlt: string;
      eyebrow: string;
      heading: string;
      description: string;
      benefitsAria: string;
      benefits: {
        storeOfValue: { title: string; description: string };
        growingDemand: { title: string; description: string };
        portfolioAddition: { title: string; description: string };
      };
    };
    solutions: {
      eyebrow: string;
      heading: string;
      description: string;
      personal: {
        eyebrow: string;
        heading: string;
        description: string;
        cta: string;
      };
      business: {
        eyebrow: string;
        heading: string;
        description: string;
        cta: string;
      };
    };
    chooseSilver: {
      imageAlt: string;
      eyebrow: string;
      heading: string;
      description: string;
      featuresAria: string;
      features: {
        silverBars: { title: string; description: string };
        silverCoins: { title: string; description: string };
        lbmaQuality: { title: string; description: string };
      };
    };
    howItWorks: Translations["howItWorks"];
    secureStorage: {
      imageAlt: string;
      eyebrow: string;
      heading: string;
      description: string;
      benefitsAria: string;
      benefits: {
        secureStorage: { title: string; description: string };
        insuranceCover: { title: string; description: string };
        transparentRecords: { title: string; description: string };
      };
    };
    faq: Translations["buyGold"]["faq"];
  };
  about: {
    hero: {
      eyebrow: string;
      heading: string;
      description: string;
      panelAria: string;
      metals: {
        gold: {
          title: string;
          description: string;
        };
        silver: {
          title: string;
          description: string;
        };
      };
    };
    whyExist: {
      imageAlt: string;
      eyebrow: string;
      heading: string;
      paragraph1: string;
      leadBold: string;
      bodyTail: string;
    };
    principles: {
      eyebrow: string;
      heading: string;
      listAria: string;
      items: {
        transparency: { title: string; description: string };
        accessibility: { title: string; description: string };
        responsibility: { title: string; description: string };
      };
    };
    whatWeOffer: {
      imageAlt: string;
      eyebrow: string;
      heading: string;
      description: string;
      cta: string;
    };
    whoServe: {
      eyebrow: string;
      heading: string;
      cardsAria: string;
      individuals: {
        heading: string;
        description: string;
        cta: string;
      };
      businesses: {
        heading: string;
        description: string;
        cta: string;
      };
    };
    ourDirection: {
      imageAlt: string;
      eyebrow: string;
      heading: string;
      paragraph1: string;
      paragraph2: string;
    };
    finalCta: {
      heading: string;
      description: string;
      actionsAria: string;
      primaryCta: string;
      secondaryCta: string;
    };
  };
}
