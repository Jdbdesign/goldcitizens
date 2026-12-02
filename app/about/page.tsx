import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import AboutFinalCtaSection from "@/components/about/AboutFinalCtaSection";
import OurDirectionSection from "@/components/about/OurDirectionSection";
import OurPrinciplesSection from "@/components/about/OurPrinciplesSection";
import WhatWeOfferSection from "@/components/about/WhatWeOfferSection";
import WhoWeServeSection from "@/components/about/WhoWeServeSection";
import WhyWeExistSection from "@/components/about/WhyWeExistSection";
import AboutHero from "@/components/hero/AboutHero";

export const metadata: Metadata = {
  title: "About Us | GoldCitizens",
  description:
    "We’re building a modern experience for individuals and businesses to explore, buy and own physical gold and silver with confidence.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="content">
        <AboutHero />
        <WhyWeExistSection />
        <OurPrinciplesSection />
        <WhatWeOfferSection />
        <WhoWeServeSection />
        <OurDirectionSection />
        <AboutFinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
