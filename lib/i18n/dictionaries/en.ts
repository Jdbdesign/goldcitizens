import type { Translations } from "../types";

export const en: Translations = {
  meta: {
    personalTitle: "Gold Citizens",
    personalDescription:
      "Own your worth. Gold Citizens is a platform built around value, opportunity and a more meaningful relationship with real gold.",
    businessTitle: "GoldCitizens Business — Global Precious-Metal Treasury",
    businessDescription:
      "Build and manage your business reserves with physical gold, silver and platinum across supported currencies through one global account.",
    goldTitle: "Buy Physical Gold | GoldCitizens",
    goldDescription:
      "Discover physical gold with GoldCitizens. Build your personal collection or explore gold as part of your business reserves.",
    silverTitle: "Buy Physical Silver | GoldCitizens",
    silverDescription:
      "Own high-purity silver bullion for personal wealth or business investment. Secure, transparent and backed by trusted global standards.",
    aboutTitle: "About Us | GoldCitizens",
    aboutDescription:
      "We’re building a modern experience for individuals and businesses to explore, buy and own physical gold and silver with confidence.",
  },
  nav: {
    primaryAria: "Primary",
    mobileAria: "Mobile",
    items: {
      gold: "Buy Gold",
      silver: "Buy Silver",
      about: "About Us",
      news: "News",
    },
    login: "Log In",
    createAccount: "Create an Account",
    openAccount: "Open an Account",
    accountTypesAria: "Account types",
    accountOptions: {
      personal: "Personal Account",
      business: "Business Account",
    },
    languageLabel: "Language",
    languageAriaPrefix: "Language",
    selectLanguageAria: "Select language",
    chooseLanguageAria: "Choose language",
    openMenuAria: "Open menu",
    closeMenuAria: "Close menu",
  },
  ticker: {
    regionAria: "Precious metals market ticker",
    metals: {
      gold: "Gold",
      silver: "Silver",
      platinum: "Platinum",
    },
    perOz: "/oz",
    unitLabel: "GBP / oz",
    live: "LIVE",
    unavailable: "UNAVAILABLE",
    utcLabel: "UTC",
    titleWithTime: "GBP spot prices per troy ounce (updated {time})",
    titleDefault: "GBP spot prices per troy ounce",
    unavailableFallback: "Live market feed unavailable",
    priceTitleSuffix: "GBP per troy ounce",
    priceUnavailableAria: "{metal} price unavailable",
    lastUpdatedPrefix: "Last updated",
    trendUpAria: "24-hour trend up",
    trendDownAria: "24-hour trend down",
    trendFlatAria: "24-hour trend flat",
  },
  personalHero: {
    sectionAria: "Gold Citizens — Precious Metals, Reimagined",
    ctaLabel: "Create a Personal Account",
    states: [
      {
        id: "starting-small",
        eyebrow: "PRECIOUS METALS, REIMAGINED",
        headline: "Start building something meaningful with precious metals.",
        description: "Begin with what you can and build towards what matters.",
      },
      {
        id: "buying-accumulating",
        eyebrow: "GOLD. SILVER. PLATINUM.",
        headline: "Own physical gold, silver and platinum in smaller amounts.",
        description: "Buy precious metals in quantities that work for you. Every gram counts.",
      },
      {
        id: "building-ownership",
        eyebrow: "YOUR GOLD. YOUR JOURNEY.",
        headline: "Turn small beginnings into meaningful precious-metal holdings.",
        description:
          "Accumulate gradually, set your goals and build your physical metal collection over time.",
      },
    ],
  },
  businessHero: {
    sectionAria: "Gold Citizens Business — Global Treasury Reserves",
    ctaLabel: "Create a Business Account",
    states: [
      {
        id: "global-precious-metals",
        eyebrow: "BUILT FOR GLOBAL BUSINESS",
        headline: "Your Business Operates Globally. Your Reserves Should Too.",
        description:
          "Build and manage your business reserves with physical gold, silver and platinum through one global account.",
      },
      {
        id: "multi-currency-flexibility",
        eyebrow: "MORE CURRENCIES. MORE POSSIBILITIES.",
        headline: "One Account. Multiple Currencies. Precious Metals.",
        description:
          "Fund your account in supported currencies and access precious metals without being limited to a single market.",
      },
      {
        id: "global-access",
        eyebrow: "VALUE WITHOUT BORDERS",
        headline: "Hold Value. Move With\nOpportunity",
        description:
          "Manage your precious-metal holdings and convert them into supported currencies when your business needs flexibility.",
      },
    ],
  },
  metalsShowcase: {
    heading: "Discover Timeless Value",
    subtitle: "Explore gold, silver and platinum. Find the metal that matches your ambitions.",
    items: {
      gold: {
        name: "Gold",
        title: "Buy Gold",
        description:
          "Own a piece of lasting value. Invest in physical gold with GoldCitizens, securely stored and insured. Build your wealth with an asset trusted across generations.",
        cta: "Buy Gold",
        alt: "GoldCitizens minted physical gold bar on a dark podium",
      },
      silver: {
        name: "Silver",
        title: "Invest in Silver",
        description:
          "Discover the potential of physical silver. Add a versatile precious metal to your portfolio and build lasting value with GoldCitizens.",
        cta: "Buy Silver",
        alt: "GoldCitizens minted physical silver bar on a dark podium",
      },
      platinum: {
        name: "Platinum",
        title: "Discover Platinum",
        description:
          "Go beyond the ordinary. Explore the rarity and industrial value of platinum and add another dimension to your precious metals portfolio.",
        cta: "Buy Platinum",
        alt: "GoldCitizens minted physical platinum bar on a dark podium",
      },
    },
  },
  saveMatters: {
    eyebrow: "SAVE FOR WHAT MATTERS",
    headingLine1: "Turn Your Goals",
    headingLine2: "into Real Assets",
    description:
      "Set a goal, save consistently, and build real value in gold, silver or platinum over time.",
    cta: "Create a Savings Goal",
    goalsAria: "Sample savings goals",
    goals: {
      home: "Buy a Home",
      education: "Education",
      retirement: "Retirement",
      future: "A Better Future",
    },
    phoneAlt:
      "GoldCitizens Gold Goals mobile app showing 847g total gold saved and a Buy a Home savings goal",
  },
  whyChoose: {
    eyebrow: "WHY GOLD CITIZENS",
    heading: "A Smarter Way to Own Precious Metals.",
    subtitle:
      "More than precious metals. A smarter, more transparent way to buy, manage and grow your physical metal holdings.",
    features: {
      "market-intelligence": {
        title: "Stay Ahead of the Market",
        description:
          "Follow gold, silver and platinum prices with regularly updated market insights and transparent pricing.",
      },
      "physical-ownership": {
        title: "Your Metals. Your Ownership.",
        description:
          "Own physical precious metals with secure storage arrangements and transparent ownership records.",
      },
      "protect-wealth": {
        title: "Value Beyond Currency",
        description:
          "Explore physical precious metals as a way to diversify your holdings and preserve long-term purchasing power.",
      },
      "portfolio-management": {
        title: "Everything in One Place",
        description:
          "Monitor your holdings, track your investment value and manage your precious metals portfolio from one platform.",
      },
    },
    gauge: {
      title: "Summary",
      ariaPrefix: "Illustrative market sentiment gauge currently pointing to",
      zones: {
        "STRONG SELL": "STRONG SELL",
        SELL: "SELL",
        NEUTRAL: "NEUTRAL",
        BUY: "BUY",
        "STRONG BUY": "STRONG BUY",
      },
      arcLabels: {
        strongSellLine1: "STRONG",
        strongSellLine2: "SELL",
        sell: "SELL",
        neutral: "NEUTRAL",
        buy: "BUY",
        strongBuyLine1: "STRONG",
        strongBuyLine2: "BUY",
      },
    },
    chart: {
      eyebrow: "Gold Spot (GBP / oz)",
      unavailable: "Unavailable",
      loading: "Loading historical gold data…",
      intervalAria: "Gold chart interval",
      chartAriaPrefix: "Gold price performance in GBP over",
      ranges: {
        "1W": "1W",
        "1M": "1M",
      },
      lowPrefix: "Low",
      highPrefix: "High",
    },
  },
  ownership: {
    eyebrow: "HOW IT’S WORTH IT",
    headingLine1: "More Than",
    headingLine2: "Ownership",
    description: "Real assets, real benefits for your financial future.",
    benefitsAria: "Ownership benefits",
    benefits: {
      "preserve-wealth": {
        title: "Preserve Your Wealth",
        description: "A proven hedge against inflation and currency risk.",
      },
      "long-term-value": {
        title: "Build Long-Term Value",
        description: "Grow your wealth steadily over time.",
      },
      "save-with-purpose": {
        title: "Save with Purpose",
        description: "Turn life goals into tangible precious metal assets.",
      },
      "global-flexibility": {
        title: "Global Flexibility",
        description: "Hold, manage and convert your value across markets.",
      },
    },
  },
  comparison: {
    eyebrow: "20-YEAR PERFORMANCE & COMPARISON",
    heading: "Precious Metals Through the Years.",
    subtitle:
      "Discover how gold, silver and platinum have performed over two decades. Explore historical market movements and see how precious metals compare with other major investment assets.",
    assetsAria: "Comparison assets",
    assetNames: {
      gold: "Gold",
      silver: "Silver",
      platinum: "Platinum",
      sp500: "S&P 500",
      bitcoin: "Bitcoin",
    },
    unitLabels: {
      gbpOz: "GBP / oz",
      usdIndex: "USD Index",
      usdBtc: "USD / BTC",
    },
    hideAssetPrefix: "Hide",
    showAssetPrefix: "Show",
    hideLineSuffix: "line",
    showLineSuffix: "line",
    rangesAria: "Historical time range",
    scaleAria: "Chart scale",
    ranges: {
      "1Y": "1Y",
      "5Y": "5Y",
      "10Y": "10Y",
      "15Y": "15Y",
      "20Y": "20Y",
      MAX: "MAX",
    },
    scale: {
      log: "Log",
      linear: "Linear",
    },
    selectedAsset: "Selected Asset",
    latestPrice: "Latest Price",
    returnBase100Suffix: "Return (Base 100)",
    periodHigh: "Period High",
    periodLow: "Period Low",
    idxPrefix: "Idx",
    ptsSuffix: "pts",
    unavailable: "Unavailable",
    loading: "Loading 20-year historical asset comparison…",
    chartAriaPrefix: "Normalized 100-base performance comparison chart over",
    milestonesAria: "Historical market milestones",
    milestones: {
      "2008-09-01": "2008 Financial Crisis",
      "2011-08-01": "2011 Gold Peak",
      "2014-10-01": "2014 BTC Index Start",
      "2020-03-01": "2020 Liquidity Surge",
      "2024-09-01": "2024–26 Metals Rally",
    },
    disclaimer:
      "Normalized to 100 at the start of each selected range using monthly USD market closes (weekly for 1Y; Bitcoin series starts Oct 2014). Current Gold, Silver and Platinum summary prices reflect latest available GBP spot quotes. Historical performance does not guarantee future returns.",
  },
  whyInvest: {
    heading: "Why Invest With GoldCitizens?",
    subtitle: "A smarter, safer and more transparent way to own physical precious metals.",
    cta: "Discover More",
    cards: {
      "easy-to-own": {
        title: "Easy to Own",
        description:
          "Own physical precious metals without the complexity. Buy, manage and monitor your holdings through one simple platform.",
        alt: "Stacked fine gold bullion bars representing simplified precious metals ownership",
      },
      "genuine-physical-bullion": {
        title: "Genuine Physical Bullion",
        description:
          "Invest in tangible gold, silver and platinum. Your investment represents physical precious metals, not just digital exposure to market prices.",
        alt: "Fine 999.9 one-kilogram physical gold bullion bar resting on dark stone",
      },
      "securely-stored": {
        title: "Securely Stored",
        description:
          "Your precious metals are stored in secure professional vault facilities, with appropriate protection and transparent ownership records.",
        alt: "Open high-security vault door revealing neatly stacked physical gold bars",
      },
      "certified-purity-quality": {
        title: "Certified Purity & Quality",
        description:
          "Quality matters. Our bullion is sourced through trusted refining channels, with purity and authenticity at the heart of every investment.",
        alt: "Laboratory purity analysis examining a physical 999.9 fine gold bar",
      },
    },
  },
  howItWorks: {
    promoAria: "Start investing with GoldCitizens",
    promoEyebrow: "YOUR WEALTH, MADE SIMPLE",
    promoHeading: "Ready to own your next opportunity?",
    promoDescription:
      "Take control of your precious metals journey. Buy, secure and manage your physical gold with GoldCitizens.",
    promoCta: "Start Investing",
    promoAlt: "Sculpted golden bull and bear illustration with rising golden candlestick bars",
    eyebrow: "HOW IT WORKS",
    heading: "From your first purchase to lasting ownership.",
    subtitle: "A simpler way to buy, secure and manage physical precious metals.",
    stepBadgePrefix: "STEP",
    steps: {
      "01": {
        number: "01",
        label: "Buy Physical Bullion",
        title: "Own Gold, Made Simple.",
        description:
          "Choose your preferred gold bullion and complete your purchase through your GoldCitizens account. Your investment gives you access to physical gold ownership with transparent pricing and a straightforward buying experience.",
        alt: "GoldCitizens online bullion ordering interface displaying Silver, Gold, and Platinum bars beside physical gold bars",
      },
      "02": {
        number: "02",
        label: "Secure Vault Storage",
        title: "Secure Storage, Without the Worry",
        description:
          "Your gold is transported through secure, insured arrangements and stored in professionally managed vault facilities. Your holdings are protected while your ownership remains recorded and accessible.",
        alt: "GoldCitizens armoured transport team transferring precious metals cases into an open high-security vault stocked with gold bars",
      },
      "03": {
        number: "03",
        label: "Manage Your Gold",
        title: "Your Gold, Your Control",
        description:
          "Keep track of your precious metals portfolio from one place. Monitor your holdings, sell when you choose or request delivery of your physical gold, all through your GoldCitizens account.",
        alt: "GoldCitizens digital portfolio dashboard showing live holdings value, gold price chart, and buy, sell, or delivery controls",
      },
    },
  },
  openAccount: {
    headingLine1: "Your Gold. Your Assets.",
    headingLine2: "Your Freedom.",
    description:
      "Own physical gold, silver and platinum with confidence. Buy, securely store and manage your precious metals through one seamless platform built around your wealth.",
    cta: "Open an Account",
  },
  businessTreasury: {
    eyebrow: "GOLDCITIZENS FOR BUSINESS",
    headingLine1: "A Modern Treasury",
    headingLine2: "for a More Resilient",
    headingLine3: "Business",
    description:
      "Hold, grow and deploy value with physical gold, silver and platinum — all in one secure, global business account.",
    primaryCta: "Open a Business Account",
    primarySoonTitle: "Business account onboarding coming soon",
    secondaryCta: "Talk to an Expert",
    secondarySoonTitle: "Expert contact scheduling coming soon",
  },
  strategicAdvantage: {
    eyebrow: "BUILT FOR BUSINESS NEEDS",
    heading: "More Than Ownership. A Strategic Advantage.",
    cards: {
      "diversify-protect": {
        title: "Diversify & Protect",
        description: "Strengthen your balance sheet with tangible, time-tested assets.",
      },
      "convert-flexibility": {
        title: "Convert with Flexibility",
        description: "Move between precious metals and supported currencies when you need it.",
      },
      "secure-transparent": {
        title: "Secure & Transparent",
        description:
          "Institutional-grade security, insured storage and clear, real-time account visibility.",
      },
      "global-business-access": {
        title: "Global Business Access",
        description:
          "Manage your holdings, place orders and track performance from anywhere in the world.",
      },
    },
  },
  businessHow: {
    eyebrow: "HOW IT WORKS",
    headingLine1: "Simple. Secure.",
    headingLine2: "Built for Business.",
    description:
      "Open an account, fund it, buy precious metals and manage your holdings — all in a few steps.",
    steps: {
      "open-account": {
        title: "1. Open an Account",
        description: "Get verified and set up your business profile.",
      },
      "fund-buy": {
        title: "2. Fund & Buy",
        description: "Add funds in supported currencies and buy gold, silver or platinum.",
      },
      "manage-deploy": {
        title: "3. Manage & Deploy",
        description:
          "Track your holdings, convert currencies and move value when your business needs it.",
      },
    },
  },
  globalMarkets: {
    eyebrow: "A GLOBAL PARTNER FOR GROWTH",
    headingLine1: "Operate Across Markets",
    headingLine2: "with Confidence",
    description:
      "Access precious metals and multi-currency capabilities across key business markets worldwide.",
    pinsAria: "Key business markets",
    imgAlt:
      "Illuminated golden globe showing international business routes across the Americas, Europe, Africa, Asia, and the Middle East",
    markets: {
      uae: "UAE",
      canada: "Canada",
      nigeria: "Nigeria",
      uk: "UK",
      usa: "USA",
    },
  },
  valueBanner: {
    headingLine1: "Put Real Value to Work",
    headingLine2: "for Your Business",
    description:
      "Open a GoldCitizens business account and give your business the strength, flexibility and global access it deserves.",
    bgAlt: "Stacked gold bullion bars resting on sculpted golden satin fabric",
    primaryCta: "Open a Business Account",
    primarySoonTitle: "Business account onboarding coming soon",
    secondaryCta: "Request a Demo",
    secondarySoonTitle: "Demo scheduling coming soon",
  },
  footer: {
    ariaLabel: "Site Footer",
    brandDesc:
      "A trusted destination to buy, sell and manage physical gold, silver and platinum.",
    contactsAria: "Contact details",
    phoneText: "044 - 022- CITIZENS",
    socialsAria: "Social media links",
    socialOnPrefix: "GoldCitizens on",
    legalAria: "Legal and policies",
    copyright: "Copyright © 2026 GoldCitizens. All rights reserved.",
    backToTopAria: "Back to top",
    groups: {
      buying: {
        heading: "Buying",
        links: {
          "buy-gold": "Buy Gold",
          "buy-silver": "Buy Silver",
          "buy-platinum": "Buy Platinum",
          "how-to-buy": "How to Buy",
          "pricing-rates": "Pricing & Live Rates",
        },
      },
      selling: {
        heading: "Selling",
        links: {
          "sell-gold": "Sell Gold",
          "sell-silver": "Sell Silver",
          "sell-platinum": "Sell Platinum",
          "how-to-sell": "How to Sell",
          "request-valuation": "Request a Valuation",
        },
      },
      about: {
        heading: "About",
        links: {
          "our-story": "Our Story",
          "why-goldcitizens": "Why GoldCitizens",
          "security-storage": "Security & Storage",
          "news-insights": "News & Insights",
          contact: "Contact",
        },
      },
      "customer-care": {
        heading: "Customer Care",
        links: {
          "contact-us": "Contact Us",
          "help-centre": "Help Centre",
          faqs: "FAQs",
          "account-support": "Account Support",
          "delivery-collection": "Delivery & Collection",
        },
      },
    },
    policies: {
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      cookies: "Cookie Policy",
      environmental: "Environmental Policy",
      slavery: "Modern Slavery Statement",
      disclaimer: "Disclaimer",
    },
  },
  buyGold: {
    hero: {
      sectionAria: "Buy physical gold with GoldCitizens",
      eyebrow: "GOLD. TANGIBLE VALUE.",
      heading: "A Timeless Asset. A More Meaningful Way to Hold Wealth.",
      description:
        "Discover physical gold with GoldCitizens. Build your personal collection or explore gold as part of your business reserves.",
      primaryCta: "Buy Gold",
      secondaryCta: "Explore Business Gold",
    },
    whyOwnGold: {
      imageAlt: "Natural golden nuggets resting on dark textured slate stone",
      eyebrow: "WHY OWN GOLD?",
      heading: "More Than a Precious Metal.",
      description:
        "For centuries, gold has been valued around the world as a store of value. It is scarce, globally recognised and widely held as a way to diversify wealth over time. Many individuals and businesses choose physical gold as part of a long-term wealth strategy.",
      benefitsAria: "Key benefits of owning gold",
      benefits: {
        storeOfValue: {
          title: "A recognised store of value",
          description: "A proven history across generations.",
        },
        scarceAsset: {
          title: "A scarce, tangible asset",
          description: "Limited supply and enduring demand.",
        },
        wealthDiversifier: {
          title: "A diversifier for your wealth",
          description: "A complementary part of a broader strategy.",
        },
      },
    },
    solutions: {
      eyebrow: "GOLD FOR EVERY KIND OF AMBITION",
      heading: "Personal and Business Solutions for Physical Gold.",
      description:
        "Whether you're building personal wealth or managing business reserves, GoldCitizens makes it simple to buy and own physical gold.",
      personal: {
        eyebrow: "For Individuals",
        heading: "Build Your Gold Collection.",
        description:
          "Buy gold at your own pace and work towards your personal savings goals.",
        cta: "Explore Personal Gold",
      },
      business: {
        eyebrow: "For Businesses",
        heading: "Make Gold Part of Your Business Reserves.",
        description:
          "Explore holding physical gold as part of a broader treasury strategy.",
        cta: "Explore Business Gold",
      },
    },
    chooseGold: {
      imageAlt:
        "Investment-grade cast gold bullion bar resting on dark textured slate",
      eyebrow: "CHOOSE HOW MUCH GOLD TO OWN",
      heading: "Start With What Works for You.",
      description:
        "Buy high-quality, investment-grade gold bullion from trusted, LBMA-certified refiners. Choose from a range of products and weights to suit your goals and budget.",
      featuresAria: "Gold buying highlights",
      features: {
        bullionBars: {
          title: "Gold bullion bars",
          description: "Investment-grade gold",
        },
        lbmaRefiners: {
          title: "LBMA-certified refiners",
          description: "Globally recognised standards",
        },
        transparentPricing: {
          title: "Transparent pricing",
          description: "Clear, up-to-date market prices",
        },
      },
    },
    secureStorage: {
      imageAlt:
        "Stacked 1000g fine gold bullion bars in warm dark vault lighting",
      eyebrow: "REAL GOLD. RESPONSIBLE STORAGE.",
      heading: "Your Gold Deserves a Secure Home.",
      description:
        "Your gold is held as physical bullion with robust security and custody arrangements. We work with trusted, professional storage partners to keep your gold safe, insured and properly documented.",
      benefitsAria: "Gold storage protections",
      benefits: {
        secureStorage: {
          title: "Secure storage",
          description: "Held in professional, high-security vaults.",
        },
        insuranceCover: {
          title: "Insurance cover",
          description: "Protected throughout storage.",
        },
        clearDocumentation: {
          title: "Clear documentation",
          description: "Ownership records for your holdings.",
        },
      },
    },
    quality: {
      imageAlt:
        "Two stacked piles of fine gold bullion bars illuminated in warm light",
      eyebrow: "QUALITY YOU CAN UNDERSTAND",
      heading: "Know Exactly What You’re Buying.",
      description:
        "We offer high-purity gold from reputable, LBMA-certified refiners, with clear product information and full transparency so you can buy with confidence.",
      listAria: "Gold quality and transparency standards",
      checklist: [
        "High purity (999.9 fine gold)",
        "Trusted, LBMA-certified refiners",
        "Clear product specifications",
        "Authenticity and ownership records",
        "Transparent, real-time pricing",
      ],
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      heading: "Common Questions About Buying Gold.",
      description:
        "Get clear answers to some of the most common questions about buying and owning physical gold.",
      items: [
        {
          id: "how-to-buy",
          question: "How do I buy gold with GoldCitizens?",
          answer:
            "Choose your preferred gold bullion and complete your purchase through your GoldCitizens account. Your investment gives you access to physical gold ownership with transparent pricing and a straightforward buying experience.",
        },
        {
          id: "small-amount",
          question: "Can I start with a small amount?",
          answer:
            "Yes. You can begin with what you can, buy physical gold in quantities and weights that suit your goals and budget, and build your collection gradually over time.",
        },
        {
          id: "fine-gold-9999",
          question: "What does 999.9 fine gold mean?",
          answer:
            "999.9 fine gold refers to high-purity, investment-grade gold bullion (99.99% pure) sourced from trusted, LBMA-certified refiners meeting globally recognised quality and purity standards.",
        },
        {
          id: "storage",
          question: "How is my gold stored?",
          answer:
            "Your gold is transported through secure, insured arrangements and stored in professionally managed, high-security vault facilities with insurance cover and clear ownership records for your holdings.",
        },
        {
          id: "business-gold",
          question: "Can businesses buy gold?",
          answer:
            "Yes. GoldCitizens offers Business Accounts for organisations looking to build and manage physical gold reserves alongside supported currencies as part of a broader treasury strategy.",
        },
        {
          id: "sell-gold",
          question: "Can I sell my gold in the future?",
          answer:
            "Yes. You can monitor your precious metals portfolio from your GoldCitizens account, sell when you choose, or request delivery of your physical gold.",
        },
        {
          id: "fixed-prices",
          question: "Are gold prices fixed?",
          answer:
            "No. Precious metal prices rise and fall with live market movements. GoldCitizens displays clear, regularly updated real-time market pricing so you can view current values with full transparency.",
        },
        {
          id: "fees",
          question: "What fees apply?",
          answer:
            "Any applicable pricing, product or storage fees are clearly shown before you complete a purchase or manage your holdings in your GoldCitizens account.",
        },
      ],
    },
  },
  buySilver: {
    hero: {
      eyebrow: "INVEST IN SILVER",
      heading: "Buy Physical Silver with Confidence.",
      description:
        "Own high-purity silver bullion for personal wealth or business investment. Secure, transparent and backed by trusted global standards.",
      actionsAria: "Silver purchase actions",
      primaryCta: "Buy Silver Now",
      secondaryCta: "Explore Solutions",
    },
    whySilver: {
      imageAlt: "Natural raw silver ore specimen resting on dark textured stone",
      eyebrow: "WHY SILVER?",
      heading: "A Strategic Asset for Today and Tomorrow.",
      description:
        "Silver is a versatile, globally traded precious metal with strong industrial demand and long-term investment potential.",
      benefitsAria: "Key benefits of owning silver",
      benefits: {
        storeOfValue: {
          title: "A tangible store of value",
          description: "Own a physical asset with real, lasting value.",
        },
        growingDemand: {
          title: "High and growing demand",
          description: "Used in industry, technology and clean energy.",
        },
        portfolioAddition: {
          title: "A smart portfolio addition",
          description: "A cost-effective way to diversify your wealth.",
        },
      },
    },
    solutions: {
      eyebrow: "SOLUTIONS FOR EVERY INVESTOR",
      heading: "Silver for Individuals and Businesses.",
      description:
        "Whether you're building personal wealth or managing corporate reserves, GoldCitizens makes it simple to buy, own and store physical silver.",
      personal: {
        eyebrow: "For Individuals",
        heading: "Build and Protect Your Wealth.",
        description:
          "Buy silver bullion at competitive prices, with secure storage and full ownership records.",
        cta: "Buy Silver for Personal Use",
      },
      business: {
        eyebrow: "For Businesses",
        heading: "A Strategic Asset for Your Business.",
        description:
          "Acquire and manage physical silver as part of your treasury, hedging or long-term investment strategy.",
        cta: "Buy Silver for Business",
      },
    },
    chooseSilver: {
      imageAlt: "Stacked 999.9 fine silver bullion bars in close-up lighting",
      eyebrow: "WHAT YOU CAN BUY",
      heading: "Investment-Grade Silver Bullion.",
      description:
        "Choose from a range of high-purity silver products, sourced from reputable, LBMA-accredited refiners.",
      featuresAria: "Silver product highlights",
      features: {
        silverBars: {
          title: "Silver bars",
          description: "High-purity bullion in multiple sizes.",
        },
        silverCoins: {
          title: "Silver coins",
          description: "Globally recognised and liquid.",
        },
        lbmaQuality: {
          title: "LBMA-quality",
          description: "Meets strict international standards.",
        },
      },
    },
    howItWorks: {
      promoAria: "Start investing in silver with GoldCitizens",
      promoEyebrow: "YOUR WEALTH, MADE SIMPLE",
      promoHeading: "Ready to own your next opportunity?",
      promoDescription:
        "Take control of your precious metals journey. Buy, secure and manage your physical silver with GoldCitizens.",
      promoCta: "Start Investing",
      promoAlt: "Sculpted golden bull and bear illustration with rising golden candlestick bars",
      eyebrow: "HOW IT WORKS",
      heading: "From your first purchase to lasting ownership.",
      subtitle: "A simpler way to buy, secure and manage physical precious metals.",
      stepBadgePrefix: "STEP",
      steps: {
        "01": {
          number: "01",
          label: "Buy Physical Bullion",
          title: "Own Silver, Made Simple.",
          description:
            "Choose your preferred silver bullion and complete your purchase through your GoldCitizens account. Your investment gives you access to physical silver ownership with transparent pricing and a straightforward buying experience.",
          alt: "GoldCitizens online bullion ordering interface displaying Silver, Gold, and Platinum bars beside physical bullion bars",
        },
        "02": {
          number: "02",
          label: "Secure Vault Storage",
          title: "Secure Storage, Without the Worry",
          description:
            "Your silver is transported through secure, insured arrangements and stored in professionally managed vault facilities. Your holdings are protected while your ownership remains recorded and accessible.",
          alt: "GoldCitizens armoured transport team transferring precious metals cases into an open high-security vault",
        },
        "03": {
          number: "03",
          label: "Manage Your Silver",
          title: "Your Silver, Your Control",
          description:
            "Keep track of your precious metals portfolio from one place. Monitor your holdings, sell when you choose or request delivery of your physical silver, all through your GoldCitizens account.",
          alt: "GoldCitizens digital portfolio dashboard showing live holdings value, market chart, and buy, sell, or delivery controls",
        },
      },
    },
    secureStorage: {
      imageAlt: "Investment-grade cast silver bullion bars arranged on dark metallic surface",
      eyebrow: "SECURE. INSURED. TRACEABLE.",
      heading: "Your Silver, Protected.",
      description:
        "Your silver is held with robust security, full insurance and clear ownership records.",
      benefitsAria: "Silver storage protections",
      benefits: {
        secureStorage: {
          title: "Secure storage",
          description: "In professional, high-security vaults.",
        },
        insuranceCover: {
          title: "Insurance cover",
          description: "Protected throughout storage.",
        },
        transparentRecords: {
          title: "Transparent records",
          description: "Full ownership and transaction history.",
        },
      },
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      heading: "Common Questions About Buying Silver.",
      description:
        "Get clear answers to some of the most common questions about buying and owning physical silver.",
      items: [
        {
          id: "how-to-buy",
          question: "How do I buy silver with GoldCitizens?",
          answer:
            "Choose your preferred silver bullion and complete your purchase through your GoldCitizens account. Your investment gives you access to physical silver ownership with transparent pricing and a straightforward buying experience.",
        },
        {
          id: "business-silver",
          question: "Can I buy silver for my business?",
          answer:
            "Yes. GoldCitizens offers Business Accounts for organisations looking to build and manage physical silver reserves alongside supported currencies as part of a treasury, hedging or long-term strategy.",
        },
        {
          id: "purity",
          question: "What purity is your silver?",
          answer:
            "We offer high-purity, investment-grade 999.9 fine silver bullion (bars and coins) sourced from reputable, LBMA-accredited refiners meeting strict international quality and purity standards.",
        },
        {
          id: "storage",
          question: "How is my silver stored?",
          answer:
            "Your silver is transported through secure, insured arrangements and stored in professionally managed, high-security vault facilities with insurance cover and transparent ownership and transaction records.",
        },
        {
          id: "delivery",
          question: "Can I take physical delivery?",
          answer:
            "Yes. You can monitor your precious metals portfolio from your GoldCitizens account, sell when you choose, or request delivery of your physical silver directly through your account.",
        },
        {
          id: "fixed-prices",
          question: "Are silver prices fixed?",
          answer:
            "No. Precious metal prices rise and fall with live market movements. GoldCitizens displays clear, regularly updated real-time market pricing so you can view current values with full transparency.",
        },
        {
          id: "fees",
          question: "What fees apply?",
          answer:
            "Any applicable pricing, product or storage fees are clearly shown before you complete a purchase or manage your holdings in your GoldCitizens account.",
        },
      ],
    },
  },
  about: {
    hero: {
      eyebrow: "ABOUT GOLDCITIZENS",
      heading: "A Simpler, More Accessible Way to Own Precious Metals.",
      description:
        "We’re building a modern experience for individuals and businesses to explore, buy and own physical gold and silver with confidence.",
      panelAria: "Core precious metals",
      metals: {
        gold: {
          title: "Gold",
          description: "A timeless store of value",
        },
        silver: {
          title: "Silver",
          description: "Versatile and widely used",
        },
      },
    },
    whyExist: {
      imageAlt: "Stacked 1000g 999.9 fine silver bullion bars in warm studio lighting",
      eyebrow: "WHY WE EXIST",
      heading: "Bringing Precious Metals Closer to You.",
      paragraph1:
        "Precious metals have long been a trusted way to hold value, build resilience and plan for the future. But for many, the process can feel complex and out of reach.",
      leadBold: "GoldCitizens exists to change that",
      bodyTail:
        " — by creating a clearer, more transparent and more accessible way to own physical gold and silver with confidence.",
    },
    principles: {
      eyebrow: "WHAT GUIDES US",
      heading: "Our Principles",
      listAria: "Our guiding principles",
      items: {
        transparency: {
          title: "Transparency",
          description: "Clear information and straightforward choices.",
        },
        accessibility: {
          title: "Accessibility",
          description: "A simple, modern experience for individuals and businesses.",
        },
        responsibility: {
          title: "Responsibility",
          description: "A trusted and thoughtful approach to precious metals.",
        },
      },
    },
    whatWeOffer: {
      imageAlt:
        "Fine gold and silver 1000g bullion bars displayed on a carved dark stone pedestal",
      eyebrow: "WHAT WE OFFER",
      heading: "One Platform. Three Precious Metals.",
      description:
        "Explore gold, silver and platinum in one place. Whether for personal ownership or a broader business strategy, GoldCitizens brings the options and information you need, in a way that’s easy to understand.",
      cta: "Explore Our Metals",
    },
    whoServe: {
      eyebrow: "WHO WE SERVE",
      heading: "Different Goals. One Precious-Metals Destination.",
      cardsAria: "Client experiences",
      individuals: {
        heading: "For Individuals",
        description:
          "Explore precious metals at your own pace. Discover gold and silver and find options that align with your personal goals.",
        cta: "Explore Personal",
      },
      businesses: {
        heading: "For Businesses",
        description:
          "Explore how precious metals can fit into a broader business or treasury strategy, with a dedicated experience designed around business needs.",
        cta: "Explore Business",
      },
    },
    ourDirection: {
      imageAlt:
        "Close-up of a 999.9 fine gold bullion bar highlighting its engraved purity marking and cast surface texture",
      eyebrow: "OUR DIRECTION",
      heading: "Building a More Accessible Future for Precious Metals.",
      paragraph1:
        "We see a future where exploring, understanding and owning precious metals feels less complicated.",
      paragraph2:
        "Our ambition is to continue building an experience that brings together accessibility, useful information and thoughtful technology — creating more ways for individuals and businesses to engage with precious metals.",
    },
    finalCta: {
      heading: "Your Journey with Precious Metals Starts Here.",
      description: "Discover gold, silver and platinum with GoldCitizens.",
      actionsAria: "Precious metals and account actions",
      primaryCta: "Explore Precious Metals",
      secondaryCta: "Create an Account",
    },
  },
};
