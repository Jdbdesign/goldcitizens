import ExplorePreciousMetals from "@/components/ExplorePreciousMetals";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/hero/Hero";
import HowItWorksSection from "@/components/HowItWorksSection";
import MarketComparisonSection from "@/components/MarketComparisonSection";
import OpenAccountSection from "@/components/OpenAccountSection";
import OwnershipBenefitsSection from "@/components/OwnershipBenefitsSection";
import SaveForWhatMattersSection from "@/components/SaveForWhatMattersSection";
import ScrollRevealObserver, { ScrollRevealBox } from "@/components/ScrollRevealObserver";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import WhyInvestSection from "@/components/WhyInvestSection";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <main id="content">
        <ScrollRevealObserver />
        <ExplorePreciousMetals />
        <SaveForWhatMattersSection />
        <ScrollRevealBox>
          <WhyChooseUsSection />
        </ScrollRevealBox>
        <OwnershipBenefitsSection />
        <MarketComparisonSection />
        <WhyInvestSection />
        <HowItWorksSection />
        <OpenAccountSection />
      </main>
      <Footer />
    </>
  );
}
