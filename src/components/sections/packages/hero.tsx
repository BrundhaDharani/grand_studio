// Packages hero.
// MOBILE: text on cream background, banner image in a strip below (no overlap).
// DESKTOP (md and up): banner is the full background, text sits in the empty
// cream area between the camera icon (left) and the film strip (right).
// The banner has NO text inside it, so the heading and paragraph below are needed.

import Image from "next/image"; // Next.js optimized image
import Link from "next/link";   // Next.js link
import { Fraunces } from "next/font/google"; // serif font for the heading

// Bold italic serif, same as the Services hero
const serif = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["italic"],
});

export default function PackagesHero() {
  return (
    // Mobile: stacked column (text, then image).
    // Desktop: height follows the banner shape (3:1), so nothing is cropped.
    // If your image is a different size, change 3/1 (example: aspect-[1536/512])
    <section className="relative flex w-full flex-col overflow-hidden bg-[#fdf3e3] md:block md:aspect-[3/1]">
      {/* ---------- TEXT ---------- */}
      {/* Mobile: normal block on top. Desktop: absolute, in the middle cream area */}
      <div className="relative z-10 px-6 pb-6 pt-10 md:absolute md:left-[19%] md:top-[20%] md:w-[38%] md:p-0">
        {/* — OUR PACKAGES — */}
       <p className="mb-5 mt-6 inline-block rounded-full bg-[#0f3d2e] px-6 py-2 text-sm font-bold uppercase tracking-[0.25em] text-[#f5d76e] shadow-md md:text-base">
  Our Packages
</p>

        {/* Big green italic heading. On desktop the size follows the screen width (vw) */}
        <h1
          className={`${serif.className} text-4xl font-bold italic leading-[1.15] text-[#0f3d26] md:text-[clamp(1.8rem,3.3vw,4.5rem)] md:leading-[1.1]`}
        >
          Wedding Packages
          <br />
          Made For Your Day
        </h1>

        {/* Paragraph */}
        <p className="mt-4 max-w-md text-base text-neutral-600 md:mt-[1.2vw] md:max-w-[32vw] md:text-[clamp(0.85rem,1.1vw,1.3rem)]">
          Simple, clear packages for every wedding, with photography, cinematic
          films and handcrafted albums.
        </p>

        {/* Button */}
        <Link
          href="/contact"
          className="mt-6 inline-block rounded-full bg-[#0f3d26] px-7 py-3 font-semibold text-white transition hover:bg-[#165a38] md:mt-[1.6vw] md:px-[2vw] md:py-[0.8vw] md:text-[clamp(0.8rem,1vw,1.1rem)]"
        >
          Book Your Date &rarr;
        </Link>
      </div>

      {/* ---------- BANNER IMAGE ---------- */}
      {/* Mobile: 260px strip below the text. Desktop: fills the section behind the text */}
      <div className="relative h-[260px] w-full md:absolute md:inset-0 md:h-auto">
        <Image
          src="/images/Package/Wedding%20Moments%20Filmstrip%20Banner.png" // spaces use %20
          alt="Wedding photography packages"
          fill
          priority // load first, it is at the top
          sizes="100vw"
          // Mobile: show the film strip side (85%). Desktop: show the full image
          className="object-cover object-[85%_center] md:object-center"
        />
      </div>
    </section>
  );
}