// src/components/sections/home/HomePage.tsx
import Hero from "./Hero";
import AboutUs from "./AboutUs";
import OurGallery from "./OurGallery";
import ClientStories from "./ClientStories";
import HowItWorks from "./HowItWorks";
import FollowOurStory from "./FollowOurStory";
import LensBackground from "@/components/common/LensBackground";

const CREAM = "#fff4d6";
const LIGHT = "#fffaf0";

function Band({
  bg,
  variant = "a",
  children,
}: {
  bg: string;
  variant?: "a" | "b";
  children: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden" style={{ backgroundColor: bg }}>
      <LensBackground variant={variant} />
      <div className="relative">{children}</div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main>
      {/* New hero (only change): banner image with text, home/Hero.tsx */}
      <Hero />

      <Band bg={LIGHT} variant="b">
        <AboutUs />
      </Band>

      <Band bg={CREAM} variant="a">
        <OurGallery />
      </Band>

      <Band bg={LIGHT} variant="b">
        <ClientStories />
      </Band>

      <Band bg={CREAM} variant="a">
        <HowItWorks />
      </Band>

      <Band bg={LIGHT} variant="b">
        <FollowOurStory />
      </Band>
    </main>
  );
}