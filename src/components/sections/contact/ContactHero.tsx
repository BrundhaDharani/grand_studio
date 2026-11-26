// Contact hero.
// The banner (dark green, camera, photos) is dark, so the text is WHITE and GOLD.
// MOBILE: text on dark green background, banner strip below (no overlap).
// DESKTOP (md and up): banner is the full background, text sits in the empty left area.

import Image from "next/image"; // Next.js optimized image
import Link from "next/link";   // Next.js link
import { Fraunces } from "next/font/google"; // serif font for the heading

const serif = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
});

export default function ContactHero() {
  return (
    // Dark green behind the image.
    // Desktop height follows the banner shape (12:5, about 2.4:1).
    // If the image is cropped, use the real size (example: md:aspect-[1696/712])
    <section className="relative flex w-full flex-col overflow-hidden bg-[#06240f] md:block md:aspect-[12/5]">
      {/* ---------- TEXT ---------- */}
      {/* Mobile: normal block on top. Desktop: absolute, inside the left 36% (camera is on the right) */}
      <div className="relative z-10 px-6 pb-8 pt-10 md:absolute md:left-[6%] md:top-[16%] md:w-[36%] md:p-0">
        {/* — CONTACT US — (gold) */}
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#e8b93a] md:mb-[0.9vw] md:text-[clamp(0.65rem,0.9vw,1.05rem)]">
          — Contact Us —
        </p>

        {/* Heading: first line white, second line gold italic */}
        <h1
          className={`${serif.className} text-4xl font-bold leading-[1.15] text-white md:text-[clamp(1.6rem,3vw,4rem)] md:leading-[1.1]`}
        >
          Let&rsquo;s Capture Your
          <br />
          <span className="italic text-[#e8b93a]">Special Moments</span>
        </h1>

        {/* Paragraph (light colour so it is readable on dark green) */}
        <p className="mt-4 max-w-md text-base text-neutral-200 md:mt-[1.2vw] md:max-w-[33vw] md:text-[clamp(0.85rem,1.05vw,1.25rem)]">
          Weddings, engagements, portraits and events. Tell us your date and
          idea, and we&rsquo;ll make memories that last forever.
        </p>

        {/* Buttons */}
        <div className="mt-6 flex flex-wrap gap-3 md:mt-[1.6vw] md:gap-[1vw]">
          {/* Gold filled button: scrolls to the form (id="contact-form") */}
          <Link
            href="#contact-form"
            className="rounded-full bg-[#e8b93a] px-7 py-3 font-semibold text-[#06240f] transition hover:bg-[#f5c542] md:px-[2vw] md:py-[0.8vw] md:text-[clamp(0.8rem,1vw,1.1rem)]"
          >
            Book Your Session
          </Link>

          {/* White outlined button: opens the phone dialer */}
          <a
            href="tel:+9163822 02582"
            className="rounded-full border border-white/70 px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-[#06240f] md:px-[2vw] md:py-[0.8vw] md:text-[clamp(0.8rem,1vw,1.1rem)]"
          >
            Call Now
          </a>
        </div>
      </div>

      {/* ---------- BANNER IMAGE ---------- */}
      {/* Mobile: 280px strip below the text. Desktop: fills the whole section behind the text */}
      <div className="relative h-[280px] w-full md:absolute md:inset-0 md:h-auto">
        <Image
          src="/images/gallery%20img/contact-mg.png" // folder has a space, so %20
          alt="Camera with wedding photos and rings"
          fill
          priority
          sizes="100vw"
          // Mobile: show the camera side (75%). Desktop: show the full picture
          className="object-cover object-[75%_center] md:object-center"
        />
      </div>
    </section>
  );
}