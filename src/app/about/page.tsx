import AboutHero from "@/components/sections/about/AboutHero";
import OurStory from "@/components/sections/about/OurStory";
import Team from "@/components/sections/about/OurTeam";

export const metadata = {
  title: "About Us | Ponvizha Grand Studio",
};

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#fff4d6] text-[#0f3d26]">
      {/* 1. Hero banner (couple + filmstrip) */}
      <AboutHero />

      {/* 2. Our Story + Experience in Numbers */}
      <OurStory/>

      {/* 3. Meet Our Team banner */}
      <Team />
    </main>
  );
}