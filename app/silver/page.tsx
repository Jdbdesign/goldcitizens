import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import BuySilverHero from "@/components/hero/BuySilverHero";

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
      </main>
      <Footer />
    </>
  );
}
