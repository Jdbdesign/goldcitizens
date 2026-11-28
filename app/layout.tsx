import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { preload } from "react-dom";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  // 400: nav + descriptions, 500: market labels, 600: buttons + prices.
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gold Citizens",
  description:
    "Own your worth. Gold Citizens is a platform built around value, opportunity and a more meaningful relationship with real gold.",
};

export const viewport: Viewport = {
  themeColor: "#070707",
};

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
    <html lang="en" className={poppins.variable}>
      {/* Browser extensions add attributes to <body> (e.g. location="localhost") before hydration. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
