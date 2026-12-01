import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HowItWorksSection from "@/components/HowItWorksSection";
import BuyGoldFaqSection from "@/components/gold/BuyGoldFaqSection";
import BuySilverHero from "@/components/hero/BuySilverHero";
import ChooseSilverSection from "@/components/silver/ChooseSilverSection";
import SecureSilverSection from "@/components/silver/SecureSilverSection";
import SilverSolutionsSection from "@/components/silver/SilverSolutionsSection";
import WhySilverSection from "@/components/silver/WhySilverSection";

export const metadata: Metadata = {
  title: "Buy Physical Silver | GoldCitizens",
  description:
    "Own high-purity silver bullion for personal wealth or business investment. Secure, transparent and backed by trusted global standards.",
};

export default function BuySilverPage() {
  return (
    <>
      <Header />
      <main id="content">
        <BuySilverHero />
        <WhySilverSection />
        <SilverSolutionsSection />
        <ChooseSilverSection />
        <HowItWorksSection variant="silver" />
        <SecureSilverSection />
        <BuyGoldFaqSection variant="silver" />
      </main>
      <Footer />
    </>
  );
}
