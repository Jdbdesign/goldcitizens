import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HowItWorksSection from "@/components/HowItWorksSection";
import BuyGoldFaqSection from "@/components/gold/BuyGoldFaqSection";
import ChooseGoldSection from "@/components/gold/ChooseGoldSection";
import GoldQualitySection from "@/components/gold/GoldQualitySection";
import GoldSolutionsSection from "@/components/gold/GoldSolutionsSection";
import SecureStorageSection from "@/components/gold/SecureStorageSection";
import WhyOwnGoldSection from "@/components/gold/WhyOwnGoldSection";
import BuyGoldHero from "@/components/hero/BuyGoldHero";

export const metadata: Metadata = {
  title: "Buy Physical Gold | GoldCitizens",
  description:
    "Discover physical gold with GoldCitizens. Build your personal collection or explore gold as part of your business reserves.",
};

export default function BuyGoldPage() {
  return (
    <>
      <Header />
      <BuyGoldHero />
      <main id="content">
        <WhyOwnGoldSection />
        <GoldSolutionsSection />
        <ChooseGoldSection />
        <SecureStorageSection />
        <GoldQualitySection />
        <HowItWorksSection />
        <BuyGoldFaqSection />
      </main>
      <Footer />
    </>
  );
}
