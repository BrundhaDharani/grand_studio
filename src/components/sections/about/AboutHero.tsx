import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="bg-[#fdf6e8]">
      <div className="relative mx-auto max-w-[1600px]">
        {/* Banner image. On phones it is cropped to the couple (right side);
            from lg up it shows in full with the text on its empty cream area.
            Tip: rename "About Hero Banner.png" to "about-hero-banner.png" and update this path. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/aboutphotos/About%20Hero%20Banner.png"
          alt="Wedding couple with a film strip, Ponvizha Grand Studio"
          className="block h-64 w-full object-cover object-right sm:h-80 lg:h-auto"
        />

        {/* Text: below the image on phones/tablets, on the image (top left) from lg up.
            Sizes use vw on large screens so they scale with the image. */}
        <div className="px-5 py-8 sm:px-8 lg:absolute lg:left-[8.5%] lg:top-[9%] lg:w-[33%] lg:p-0">
          <p className="text-[11px] font-semibold tracking-[0.3em] text-[#c99a1f] sm:text-xs lg:text-[clamp(0.6rem,0.75vw,0.9rem)]">
            ABOUT PONVIZHA GRAND STUDIO
          </p>

          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.15] text-[#0f3d26] sm:text-5xl lg:mt-[0.6vw] lg:text-[clamp(1.5rem,2.7vw,3.4rem)]">
            Capture Love,
            <br />
            <span className="text-[#c99a1f]">in precious moments</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#0f3d26]/80 sm:text-lg lg:mt-[0.9vw] lg:hidden lg:max-w-none lg:text-[clamp(0.72rem,0.95vw,1.1rem)] xl:block">
            <span className="font-[family-name:var(--font-tamil)] font-semibold">
              பொன்விழா
            </span>{" "}
            Grand Studio freezes the smiles, the tears and the traditions of
            your big day, so you can relive them forever.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-[1.2vw]">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#0f3d26] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e8b93a] hover:text-[#0f3d26] lg:px-[1.5vw] lg:py-[0.6vw] lg:text-[clamp(0.7rem,0.85vw,1rem)]"
            >
              Book a Shoot <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-full border border-[#0f3d26] px-6 py-3 text-sm font-semibold text-[#0f3d26] transition-colors hover:bg-[#0f3d26] hover:text-white lg:px-[1.5vw] lg:py-[0.6vw] lg:text-[clamp(0.7rem,0.85vw,1rem)]"
            >
              Our Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}