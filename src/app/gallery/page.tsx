import { GalleryHero } from "@/components/sections/gallery";
import FollowOurStory from "@/components/sections/home/FollowOurStory";

export const metadata = {
  title: "Gallery | Ponvizha Grand Studio",
  description:
    "A glimpse of the wedding moments captured by Ponvizha Grand Studio.",
};

export default function GalleryPage() {
  return (
    <main className="bg-[#fffaf0]">
      <GalleryHero />

      {/* Instagram feed (replaces the placeholder) */}
      <div id="gallery-grid" className="scroll-mt-28">
        <FollowOurStory />
      </div>
    </main>
  );
}