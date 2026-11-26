// Services hero.
// MOBILE: text on cream background, camera image in a strip below (no overlap).
// DESKTOP (md and up): banner is the full background, text sits on top (scales with width).
// service-hero.png has NO text inside it, so the heading and paragraph below are needed.

import Image from "next/image"; // Next.js optimized image
import { Fraunces } from "next/font/google"; // serif font for the heading

// Bold italic serif, like the design
const serif = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["italic"],
});

export default function ServicesHero() {
  return (
    // Mobile: stacked column (text, then image).
    // Desktop: height follows the banner shape (3:1), so nothing is cropped.
    // If your image is a different size, change 3/1 (example: aspect-[1536/512])
    <section className="relative flex w-full flex-col overflow-hidden bg-[#fdf3e3] md:block md:aspect-[3/1]">
      {/* ---------- TEXT ---------- */}
      {/* Mobile: normal block on top. Desktop: placed on top of the banner (absolute) */}
      <div className="relative z-10 px-6 pb-6 pt-10 md:absolute md:left-[7.4%] md:top-[15%] md:w-[52%] md:p-0">
        {/* — OUR SERVICES — */}
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#0f3d26] md:mb-[0.9vw] md:text-[clamp(0.7rem,0.95vw,1.1rem)]">
          — Our Services —
        </p>

        {/* Big green italic heading. On desktop the size follows the screen width (vw) */}
        <h1
          className={`${serif.className} text-4xl font-bold italic leading-[1.15] text-[#0f3d26] md:text-[clamp(2rem,3.9vw,5rem)] md:leading-[1.1]`}
        >
          Photography &amp;
          <br />
          Videography Services
        </h1>

        {/* Paragraph */}
        <p className="mt-4 max-w-md text-base text-neutral-600 md:mt-[1.4vw] md:max-w-[38vw] md:text-[clamp(0.9rem,1.2vw,1.4rem)]">
          From timeless wedding stories to creative visual experiences, we
          capture it all.
        </p>
      </div>

      {/* ---------- BANNER IMAGE ---------- */}
      {/* Mobile: 260px strip below the text. Desktop: fills the whole section behind the text */}
      <div className="relative h-[260px] w-full md:absolute md:inset-0 md:h-auto">
        <Image
          src="/images/services%20img/service-hero.png" // folder has a space, so %20
          alt="Photography and videography services"
          fill
          priority // load first, it is at the top
          sizes="100vw"
          // Mobile: show the camera side (80%). Desktop: align right
          className="object-cover object-[80%_center] md:object-right"
        />
      </div>
    </section>
  );
}