import type { Translations } from "../types";

export const ar: Translations = {
  meta: {
    personalTitle: "Gold Citizens — المعادن الثمينة المادية",
    personalDescription:
      "امتلك قيمتك الحقيقية. منصة Gold Citizens مبنية حول حفظ القيمة واقتناص الفرص وبناء علاقة أعمق مع الذهب الحقيقي.",
    businessTitle: "GoldCitizens Business — الخزانة العالمية للمعادن الثمينة",
    businessDescription:
      "ابنِ احتياطيات شركتك وأدرها بالذهب والفضة والبلاتين المادي عبر عملات متعددة من خلال حساب عالمي واحد.",
  },
  nav: {
    primaryAria: "التنقل الرئيسي",
    mobileAria: "تنقل الجوال",
    items: {
      gold: "شراء الذهب",
      silver: "شراء الفضة",
      about: "من نحن",
      news: "الأخبار",
    },
    login: "تسجيل الدخول",
    openAccount: "افتح حساباً",
    accountTypesAria: "أنواع الحسابات",
    accountOptions: {
      personal: "حساب شخصي",
      business: "حساب أعمال",
    },
    languageLabel: "اللغة",
    languageAriaPrefix: "اللغة",
    selectLanguageAria: "اختر اللغة",
    chooseLanguageAria: "تحديد اللغة",
    openMenuAria: "فتح القائمة",
    closeMenuAria: "إغلاق القائمة",
  },
  ticker: {
    regionAria: "شريط أسعار المعادن الثمينة",
    metals: {
      gold: "الذهب",
      silver: "الفضة",
      platinum: "البلاتين",
    },
    perOz: "/أونصة",
    unitLabel: "جنيه إسترليني / أونصة",
    live: "مباشر",
    unavailable: "غير متاح",
    utcLabel: "ت.ع.م",
    titleWithTime: "أسعار الجنيه الإسترليني الفورية للأونصة الترويسية (تحديث {time})",
    titleDefault: "أسعار الجنيه الإسترليني الفورية للأونصة الترويسية",
    unavailableFallback: "بيانات السوق المباشرة غير متاحة",
    priceTitleSuffix: "جنيه إسترليني للأونصة",
    priceUnavailableAria: "سعر {metal} غير متاح",
    lastUpdatedPrefix: "آخر تحديث",
    trendUpAria: "اتجاه صعودي خلال 24 ساعة",
    trendDownAria: "اتجاه هبوطي خلال 24 ساعة",
    trendFlatAria: "اتجاه مستقر خلال 24 ساعة",
  },
  personalHero: {
    sectionAria: "Gold Citizens — المعادن الثمينة برؤية متجددة",
    ctaLabel: "إنشاء حساب شخصي",
    states: [
      {
        id: "starting-small",
        eyebrow: "المعادن الثمينة برؤية متجددة",
        headline: "ابدأ ببناء ثروة ذات قيمة حقيقية بالمعادن الثمينة.",
        description: "ابدأ بما يناسب إمكاناتك وابنِ مستقبلك خطوة بخطوة.",
      },
      {
        id: "buying-accumulating",
        eyebrow: "الذهب. الفضة. البلاتين.",
        headline: "امتلك الذهب والفضة والبلاتين المادي بكميات تناسبك.",
        description: "اشترِ المعادن الثمينة بالكمية التي تلائمك. كل غرام يصنع فارقاً.",
      },
      {
        id: "building-ownership",
        eyebrow: "ذهبك. رحلتك.",
        headline: "حوّل البدايات البسيطة إلى مقتنيات مادية راسخة.",
        description:
          "راكم أصولك تدريجياً، وحدد أهدافك، ونمِّ رصيدك من المعادن المادية بمرور الوقت.",
      },
    ],
  },
  businessHero: {
    sectionAria: "Gold Citizens Business — احتياطيات الخزانة العالمية",
    ctaLabel: "إنشاء حساب أعمال",
    states: [
      {
        id: "global-precious-metals",
        eyebrow: "مصمم للأعمال العالمية",
        headline: "أعمالك تنمو عالمياً. واحتياطياتك يجب أن تواكبها.",
        description:
          "ابنِ احتياطيات شركتك وأدرها بالذهب والفضة والبلاتين المادي عبر حساب عالمي موحد.",
      },
      {
        id: "multi-currency-flexibility",
        eyebrow: "عملات أكثر. آفاق أوسع.",
        headline: "حساب واحد. عملات متعددة. معادن ثمينة.",
        description:
          "موّل حسابك بالعملات المدعومة واقتنِ المعادن الثمينة دون التقيد بسوق واحد.",
      },
      {
        id: "global-access",
        eyebrow: "قيمة بلا حدود",
        headline: "احفظ القيمة. وتحرك مع\nكل فرصة واعدة",
        description:
          "أدر حيازاتك من المعادن الثمينة وحوّلها إلى العملات المدعومة متى احتاجت شركتك إلى المرونة.",
      },
    ],
  },
  metalsShowcase: {
    heading: "اكتشف قيمة لا يحدها زمن",
    subtitle: "استكشف الذهب والفضة والبلاتين واختر المعدن الذي يلائم تطلعاتك.",
    items: {
      gold: {
        name: "الذهب",
        title: "اشترِ الذهب",
        description:
          "امتلك أصلاً يحفظ القيمة عبر الأجيال. استثمر في الذهب المادي مع GoldCitizens بحفظ آمن وتأمين شامل.",
        cta: "شراء الذهب",
        alt: "سبيكة ذهب مادية مسكوكة من GoldCitizens على قاعدة داكنة",
      },
      silver: {
        name: "الفضة",
        title: "استثمر في الفضة",
        description:
          "اكتشف إمكانات الفضة المادية وأضف معدناً متعدد الاستخدامات لتعزيز تنوع محفظتك الاستثمارية.",
        cta: "شراء الفضة",
        alt: "سبيكة فضة مادية مسكوكة من GoldCitizens على قاعدة داكنة",
      },
      platinum: {
        name: "البلاتين",
        title: "اكتشف البلاتين",
        description:
          "تجاوز المألوف واستكشف ندرة البلاتين وقيمته الصناعية لإضافة بُعد جديد لمحفظتك.",
        cta: "شراء البلاتين",
        alt: "سبيكة بلاتين مادية مسكوكة من GoldCitizens على قاعدة داكنة",
      },
    },
  },
  saveMatters: {
    eyebrow: "ادّخر لما يهمك",
    headingLine1: "حوّل أهدافك",
    headingLine2: "إلى أصول حقيقية",
    description:
      "حدد هدفاً، وادّخر بانتظام، وابنِ قيمة حقيقية من الذهب أو الفضة أو البلاتين مع مرور الوقت.",
    cta: "أنشئ هدف ادخار",
    goalsAria: "أمثلة أهداف الادخار",
    goals: {
      home: "شراء منزل",
      education: "التعليم",
      retirement: "التقاعد",
      future: "مستقبل أفضل",
    },
    phoneAlt:
      "تطبيق GoldCitizens لأهداف الذهب يعرض 847 غراماً من الذهب المدخر وهدف شراء منزل",
  },
  whyChoose: {
    eyebrow: "لماذا GOLD CITIZENS",
    heading: "طريقة أذكى لامتلاك المعادن الثمينة.",
    subtitle:
      "أكثر من مجرد معادن ثمينة؛ أسلوب أكثر ذكاءً وشفافية لشراء أصولك المادية وإدارتها وتنميتها.",
    features: {
      "market-intelligence": {
        title: "كن سابقاً للسوق",
        description:
          "تابع أسعار الذهب والفضة والبلاتين مع تحليلات محدثة بانتظام وتسعير يتسم بالشفافية.",
      },
      "physical-ownership": {
        title: "معادنك. ملكيتك التامة.",
        description:
          "امتلك معادن ثمينة مادية فعلية مع ترتيبات حفظ آمنة وسجلات ملكية موثقة وواضحة.",
      },
      "protect-wealth": {
        title: "قيمة تتجاوز العملات",
        description:
          "استعن بالمعادن الثمينة المادية لتنويع مقتنياتك والحفاظ على القوة الشرائية على المدى الطويل.",
      },
      "portfolio-management": {
        title: "كل شيء في مكان واحد",
        description:
          "راقب حيازاتك، وتابع قيمة استثماراتك، وأدر محفظتك من المعادن الثمينة عبر منصة واحدة.",
      },
    },
    gauge: {
      title: "الملخص",
      ariaPrefix: "مؤشر اتجاه السوق التوضيحي يشير حالياً إلى",
      zones: {
        "STRONG SELL": "بيع قوي",
        SELL: "بيع",
        NEUTRAL: "محايد",
        BUY: "شراء",
        "STRONG BUY": "شراء قوي",
      },
      arcLabels: {
        strongSellLine1: "بيع",
        strongSellLine2: "قوي",
        sell: "بيع",
        neutral: "محايد",
        buy: "شراء",
        strongBuyLine1: "شراء",
        strongBuyLine2: "قوي",
      },
    },
    chart: {
      eyebrow: "الذهب الفوري (GBP / أونصة)",
      unavailable: "غير متاح",
      loading: "جارٍ تحميل البيانات التاريخية للذهب…",
      intervalAria: "نطاق الرسم البياني للذهب",
      chartAriaPrefix: "أداء سعر الذهب بالجنيه الإسترليني خلال",
      ranges: {
        "1W": "أسبوع",
        "1M": "شهر",
      },
      lowPrefix: "الأدنى",
      highPrefix: "الأعلى",
    },
  },
  ownership: {
    eyebrow: "كيف تتحقق القيمة",
    headingLine1: "أكثر من مجرد",
    headingLine2: "امتلاك",
    description: "أصول حقيقية ومزايا فعلية لمستقبلك المالي.",
    benefitsAria: "مزايا الامتلاك",
    benefits: {
      "preserve-wealth": {
        title: "احفظ ثروتك",
        description: "تحوط موثوق ضد التضخم ومخاطر تقلبات العملات.",
      },
      "long-term-value": {
        title: "ابنِ قيمة طويلة الأمد",
        description: "نمِّ ثروتك بثبات واستقرار مع مرور الزمن.",
      },
      "save-with-purpose": {
        title: "ادّخر لهدف واضح",
        description: "حوّل طموحات حياتك إلى أصول مادية ملموسة.",
      },
      "global-flexibility": {
        title: "مرونة عالمية",
        description: "احتفظ بقيمتك وأدرها وحوّلها بسلاسة عبر الأسواق.",
      },
    },
  },
  comparison: {
    eyebrow: "الأداء والمقارنة خلال 20 عاماً",
    heading: "المعادن الثمينة عبر السنين.",
    subtitle:
      "اكتشف أداء الذهب والفضة والبلاتين على مدى عقدين، وقارن تحركاتها التاريخية مع أبرز الأصول الاستثمارية الأخرى.",
    assetsAria: "أصول المقارنة",
    assetNames: {
      gold: "الذهب",
      silver: "الفضة",
      platinum: "البلاتين",
      sp500: "S&P 500",
      bitcoin: "بيتكوين",
    },
    unitLabels: {
      gbpOz: "جنيه / أونصة",
      usdIndex: "مؤشر الدولار",
      usdBtc: "دولار / بيتكوين",
    },
    hideAssetPrefix: "إخفاء",
    showAssetPrefix: "إظهار",
    hideLineSuffix: "خط",
    showLineSuffix: "خط",
    rangesAria: "الفترة التاريخية",
    scaleAria: "مقياس الرسم",
    ranges: {
      "1Y": "1سنة",
      "5Y": "5سنوات",
      "10Y": "10س",
      "15Y": "15س",
      "20Y": "20س",
      MAX: "الكل",
    },
    scale: {
      log: "لوغاريتمي",
      linear: "خطي",
    },
    selectedAsset: "الأصل المحدد",
    latestPrice: "أحدث سعر",
    returnBase100Suffix: "العائد (أساس 100)",
    periodHigh: "أعلى مستوى",
    periodLow: "أدنى مستوى",
    idxPrefix: "مؤشر",
    ptsSuffix: "نقطة",
    unavailable: "غير متاح",
    loading: "جارٍ تحميل بيانات المقارنة لعشرين عاماً…",
    chartAriaPrefix: "مخطط مقارنة الأداء المعياري بأساس 100 خلال",
    milestonesAria: "محطات السوق التاريخية",
    milestones: {
      "2008-09-01": "الأزمة المالية 2008",
      "2011-08-01": "ذروة الذهب 2011",
      "2014-10-01": "بداية مؤشر BTC 2014",
      "2020-03-01": "موجة السيولة 2020",
      "2024-09-01": "صعود المعادن 2024–26",
    },
    disclaimer:
      "مقاس على أساس 100 في بداية كل فترة محددة وفق إغلاقات السوق الشهرية بالدولار (أسبوعية لفترة سنة؛ وتبدأ سلسلة بيتكوين في أكتوبر 2014). تعكس أسعار الذهب والفضة والبلاتين الحالية أحدث أسعار الإغلاق الفورية بالجنيه الإسترليني. الأداء السابق لا يضمن النتائج المستقبلية.",
  },
  whyInvest: {
    heading: "لماذا تستثمر مع GoldCitizens؟",
    subtitle: "طريقة أذكى وأكثر أماناً وشفافية لامتلاك المعادن الثمينة المادية.",
    cta: "اكتشف المزيد",
    cards: {
      "easy-to-own": {
        title: "سهولة التملك",
        description:
          "امتلك المعادن الثمينة المادية دون تعقيد. اشترِ وأدر وراقب مقتنياتك عبر منصة واحدة مبسطة.",
        alt: "سبائك ذهب خالص مكدسة تمثل سهولة امتلاك المعادن الثمينة",
      },
      "genuine-physical-bullion": {
        title: "سبائك مادية حقيقية",
        description:
          "استثمر في ذهب وفضة وبلاتين ملموس، وليس مجرد تعرض رقمي لتقلبات الأسعار.",
        alt: "سبيكة ذهب صافي عيار 999.9 بوزن كيلوغرام واحد على حجر داكن",
      },
      "securely-stored": {
        title: "تخزين عالي الأمان",
        description:
          "تُحفظ معادنك في خزائن احترافية مؤمنة بالكامل مع سجلات ملكية شفافة.",
        alt: "باب خزنة عالية الأمان مفتوح يكشف عن سبائك ذهب مرتبة",
      },
      "certified-purity-quality": {
        title: "نقاء وجودة معتمدان",
        description:
          "تُورَّد سبائكنا عبر مصافٍ موثوقة مع ضمان النقاء والأصالة في كل عملية.",
        alt: "فحص مخبري لنقاء سبيكة ذهب مادية عيار 999.9",
      },
    },
  },
  howItWorks: {
    promoAria: "ابدأ الاستثمار مع GoldCitizens",
    promoEyebrow: "ثروتك ببساطة",
    promoHeading: "هل أنت مستعد لاقتناص فرصتك القادمة؟",
    promoDescription:
      "تحكم في رحلتك مع المعادن الثمينة. اشترِ واحفظ وأدر ذهبك المادي بكل ثقة مع GoldCitizens.",
    promoCta: "ابدأ الاستثمار",
    promoAlt: "مجسم ذهبي للثور والدب مع أعمدة تداول صاعدة",
    eyebrow: "كيف تعمل المنصة",
    heading: "من أول عملية شراء إلى ملكية مستدامة.",
    subtitle: "طريقة أبسط لشراء المعادن الثمينة المادية وتأمينها وإدارتها.",
    stepBadgePrefix: "الخطوة",
    steps: {
      "01": {
        number: "01",
        label: "اشترِ السبائك المادية",
        title: "امتلاك الذهب بأبسط صورة.",
        description:
          "اختر سبائك الذهب المفضلة لديك وأتمّ الشراء عبر حسابك في GoldCitizens بتسعير واضح وتجربة سلسة.",
        alt: "واجهة طلب السبائك عبر الإنترنت من GoldCitizens وتظهر فيها الفضة والذهب والبلاتين",
      },
      "02": {
        number: "02",
        label: "حفظ مؤمّن في الخزائن",
        title: "تخزين آمن دون قلق",
        description:
          "يُنقل ذهبك عبر ترتيبات نقل مؤمنة ومحمية ويُخزن في خزائن تدار باحترافية مع توثيق كامل للملكية.",
        alt: "فريق نقل مصفح ينقل المعادن الثمينة إلى خزنة عالية الأمان",
      },
      "03": {
        number: "03",
        label: "أدر ذهبك بمرونة",
        title: "ذهبك تحت سيطرتك",
        description:
          "تابع محفظتك من مكان واحد، وبع في الوقت الذي تختاره، أو اطلب تسليم ذهبك المادي مباشرة.",
        alt: "لوحة تحكم GoldCitizens الرقمية لعرض القيمة الفورية وخيارات الشراء والبيع والتسليم",
      },
    },
  },
  openAccount: {
    headingLine1: "ذهبك. أصولك.",
    headingLine2: "حريتك المالية.",
    description:
      "امتلك الذهب والفضة والبلاتين المادي بثقة. اشترِ وخزّن وأدر معادنك الثمينة عبر منصة واحدة متكاملة.",
    cta: "افتح حساباً",
  },
  businessTreasury: {
    eyebrow: "GOLDCITIZENS للأعمال",
    headingLine1: "خزانة عصرية",
    headingLine2: "لشركة أكثر مرونة",
    headingLine3: "وصموداً",
    description:
      "احتفظ بالقيمة ونمِّها ووظّفها باستخدام الذهب والفضة والبلاتين المادي — في حساب أعمال عالمي وآمن.",
    primaryCta: "افتح حساب أعمال",
    primarySoonTitle: "تسجيل حسابات الأعمال سيتوفر قريباً",
    secondaryCta: "تحدث إلى خبير",
    secondarySoonTitle: "جدولة المكالمات مع الخبراء ستتوفر قريباً",
  },
  strategicAdvantage: {
    eyebrow: "مصمم لاحتياجات الشركات",
    heading: "أكثر من مجرد امتلاك. ميزة استراتيجية.",
    cards: {
      "diversify-protect": {
        title: "التنويع والحماية",
        description: "عزز ميزانية شركتك بأصول مادية ملموسة أثبتت جدارتها عبر الزمن.",
      },
      "convert-flexibility": {
        title: "التحويل بمرونة",
        description: "تنقّل بسلاسة بين المعادن الثمينة والعملات المدعومة عند حاجة أعمالك.",
      },
      "secure-transparent": {
        title: "الأمان والشفافية",
        description:
          "أمان بمستوى مؤسسي، وحفظ مؤمّن بالكامل، ورؤية فورية دقيقة لحسابك.",
      },
      "global-business-access": {
        title: "وصول عالمي للأعمال",
        description: "أدر حيازاتك، ونفّذ أوامرك، وتابع الأداء من أي مكان في العالم.",
      },
    },
  },
  businessHow: {
    eyebrow: "كيف تعمل المنصة",
    headingLine1: "بساطة. أمان.",
    headingLine2: "مصممة للأعمال.",
    description:
      "افتح حساباً، وموّله، واشترِ المعادن الثمينة، وأدر احتياطياتك في خطوات معدودة.",
    steps: {
      "open-account": {
        title: "1. افتح حساباً",
        description: "أكمل التحقق وأعدّ ملف شركتك بسهولة.",
      },
      "fund-buy": {
        title: "2. موّل واشترِ",
        description: "أضف الأموال بالعملات المدعومة واشترِ الذهب أو الفضة أو البلاتين.",
      },
      "manage-deploy": {
        title: "3. أدر ووظّف",
        description: "تابع حيازاتك، وحوّل العملات، وانقل القيمة متى احتاجت شركتك.",
      },
    },
  },
  globalMarkets: {
    eyebrow: "شريك عالمي للنمو",
    headingLine1: "توسع عبر الأسواق",
    headingLine2: "بثقة كاملة",
    description:
      "استفد من المعادن الثمينة والقدرات متعددة العملات عبر أبرز مراكز الأعمال حول العالم.",
    pinsAria: "الأسواق التجارية الرئيسية",
    imgAlt: "كرة أرضية ذهبية مضيئة تُظهر مسارات الأعمال الدولية حول العالم",
    markets: {
      uae: "الإمارات",
      canada: "كندا",
      nigeria: "نيجيريا",
      uk: "المملكة المتحدة",
      usa: "الولايات المتحدة",
    },
  },
  valueBanner: {
    headingLine1: "ضع القيمة الحقيقية في خدمة",
    headingLine2: "نمو أعمالك",
    description:
      "افتح حساب أعمال مع GoldCitizens وامنح شركتك القوة والمرونة والوصول العالمي الذي تستحقه.",
    bgAlt: "سبائك ذهب مكدسة على قماش ساتان ذهبي",
    primaryCta: "افتح حساب أعمال",
    primarySoonTitle: "تسجيل حسابات الأعمال سيتوفر قريباً",
    secondaryCta: "اطلب عرضاً توضيحياً",
    secondarySoonTitle: "جدولة العروض التوضيحية ستتوفر قريباً",
  },
  footer: {
    ariaLabel: "تذييل الموقع",
    brandDesc:
      "وجهتك الموثوقة لشراء وبيع وإدارة الذهب والفضة والبلاتين المادي.",
    contactsAria: "بيانات التواصل",
    phoneText: "044 - 022- CITIZENS",
    socialsAria: "روابط التواصل الاجتماعي",
    socialOnPrefix: "GoldCitizens على",
    legalAria: "الشروط والسياسات القانونية",
    copyright: "حقوق النشر © 2026 GoldCitizens. جميع الحقوق محفوظة.",
    backToTopAria: "العودة إلى الأعلى",
    groups: {
      buying: {
        heading: "الشراء",
        links: {
          "buy-gold": "شراء الذهب",
          "buy-silver": "شراء الفضة",
          "buy-platinum": "شراء البلاتين",
          "how-to-buy": "كيفية الشراء",
          "pricing-rates": "الأسعار الفورية",
        },
      },
      selling: {
        heading: "البيع",
        links: {
          "sell-gold": "بيع الذهب",
          "sell-silver": "بيع الفضة",
          "sell-platinum": "بيع البلاتين",
          "how-to-sell": "كيفية البيع",
          "request-valuation": "طلب تقييم",
        },
      },
      about: {
        heading: "عن الشركة",
        links: {
          "our-story": "قصتنا",
          "why-goldcitizens": "لماذا GoldCitizens",
          "security-storage": "الأمان والتخزين",
          "news-insights": "الأخبار والتحليلات",
          contact: "تواصل معنا",
        },
      },
      "customer-care": {
        heading: "خدمة العملاء",
        links: {
          "contact-us": "اتصل بنا",
          "help-centre": "مركز المساعدة",
          faqs: "الأسئلة الشائعة",
          "account-support": "دعم الحساب",
          "delivery-collection": "التسليم والاستلام",
        },
      },
    },
    policies: {
      privacy: "سياسة الخصوصية",
      terms: "الشروط والأحكام",
      cookies: "سياسة ملفات الارتباط",
      environmental: "السياسة البيئية",
      slavery: "بيان مكافحة الرق الحديث",
      disclaimer: "إخلاء المسؤولية",
    },
  },
};
