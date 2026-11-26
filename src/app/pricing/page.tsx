// Packages page = Hero + Pricing cards, with the lens background behind the cards

import LensBackground from "@/components/common/LensBackground";
import PackagesHero from "@/components/sections/packages/hero";
import Pricing from "@/components/sections/packages/pricing"; // both come from index.ts

// Browser tab title and SEO
export const metadata = {
  title: "Packages | Ponvizha Grand Studio",
};

export default function PackagesPage() {
  return (
    <main className="relative bg-[#fff4d6]">
      {/* Top banner */}
      <PackagesHero />

      {/* Pricing cards with the lens background behind them */}
      <div className="relative overflow-hidden">
        <LensBackground variant="a" />
        <div className="relative">
          <Pricing />
        </div>
      </div>
    </main>
  );
}