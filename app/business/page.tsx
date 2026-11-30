import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import BusinessHowItWorksSection from "@/components/business/BusinessHowItWorksSection";
import BusinessTreasurySection from "@/components/business/BusinessTreasurySection";
import GlobalMarketsSection from "@/components/business/GlobalMarketsSection";
import StrategicAdvantageSection from "@/components/business/StrategicAdvantageSection";
import ValueBannerSection from "@/components/business/ValueBannerSection";
import BusinessHero from "@/components/hero/BusinessHero";

export const metadata: Metadata = {
  title: "GoldCitizens Business — Global Precious-Metal Treasury",
  description:
    "Build and manage your business reserves with physical gold, silver and platinum across supported currencies through one global account.",
};

export default function BusinessHome() {
  return (
    <>
      <Header />
      <BusinessHero />
      <main id="content">
        <BusinessTreasurySection />
        <StrategicAdvantageSection />
        <BusinessHowItWorksSection />
        <GlobalMarketsSection />
        <ValueBannerSection />
      </main>
      <Footer />
    </>
  );
}
