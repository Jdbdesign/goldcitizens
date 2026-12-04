import type { Metadata, Viewport } from "next";
import { Amiri, IBM_Plex_Sans_Arabic, Poppins } from "next/font/google";
import { preload } from "react-dom";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";
import CookieConsent from "@/components/CookieConsent";
import "./globals.css";
import "./auth.css";
import "./cookies.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  // 400: nav + descriptions, 500: market labels, 600: buttons + prices.
  weight: ["400", "500", "600"],
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic-ui",
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-arabic-display",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gold Citizens",
  description:
    "Own your worth. Gold Citizens is a platform built around value, opportunity and a more meaningful relationship with real gold.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

const LOCALE_INIT_SCRIPT = `(function(){try{var k='gc_language',c='gc_lang',v=localStorage.getItem(k);if(!v){var m=document.cookie.match(/(?:^|;\\s*)gc_lang=([^;]+)/);v=m?decodeURIComponent(m[1]):null}if(v==='ar'||v==='de'||v==='fr'||v==='nl'||v==='en'){var r=document.documentElement;r.lang=v;r.dir=v==='ar'?'rtl':'ltr';r.dataset.locale=v}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Hero poster is the LCP element: fetch the right size from <head>, before anything else.
  preload("/videos/hero-final-poster-m.webp", {
    as: "image",
    fetchPriority: "high",
    media: "(max-width: 767px)",
  });
  preload("/videos/hero-final-poster.webp", {
    as: "image",
    fetchPriority: "high",
    media: "(min-width: 768px)",
  });
  preload("/fonts/ArianeCoachella-Bold.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });
  preload("/fonts/crimson-text/CrimsonText-Regular.ttf", {
    as: "font",
    type: "font/ttf",
    crossOrigin: "anonymous",
  });
  preload("/fonts/crimson-text/CrimsonText-SemiBold.ttf", {
    as: "font",
    type: "font/ttf",
    crossOrigin: "anonymous",
  });

  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${poppins.variable} ${ibmPlexArabic.variable} ${amiri.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LOCALE_INIT_SCRIPT }} />
      </head>
      {/* Browser extensions add attributes to <body> (e.g. location="localhost") before hydration. */}
      <body suppressHydrationWarning>
        <LanguageProvider>{children}<CookieConsent /></LanguageProvider>
      </body>
    </html>
  );
}
