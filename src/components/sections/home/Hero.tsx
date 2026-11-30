import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-[#fdf3e2]">
      <div className="relative mx-auto max-w-[1920px]">
        {/* Banner image (couple + gold wave + leaves).
            Phones/tablets: cropped to the couple, text below.
            lg and up: full banner with the text on its empty cream area. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/aboutphotos/Wedding Banner.png"
          alt="Wedding couple photographed by Ponvizha Grand Studio"
          className="block h-64 w-full object-cover object-right sm:h-80 lg:h-auto"
        />

        <div className="px-5 py-8 sm:px-8 lg:absolute lg:bottom-[10%] lg:left-[7%] lg:top-[14%] lg:flex lg:w-[40%] lg:flex-col lg:justify-center lg:p-0">
          {/* Label with lines */}
          <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.3em] text-[#0f3d26] sm:text-xs lg:gap-[1vw] lg:text-[clamp(0.6rem,1vw,1.2rem)]">
            <span className="h-px w-8 bg-[#c99a1f] lg:w-[3.2vw]" />
            CAPTURE &bull; CREATE &bull; CELEBRATE
            <span className="hidden h-px w-8 bg-[#c99a1f] sm:block lg:w-[3.2vw]" />
          </p>

          {/* Heading */}
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.12] text-[#0f3d26] sm:text-5xl lg:mt-[1.2vw] lg:text-[clamp(1.8rem,3.7vw,5rem)]">
            <span className="block">Capture Life&rsquo;s</span>
            <span className="block">Most Beautiful</span>
            <span className="block">Moments</span>
          </h1>

          {/* Italic subtitle */}
          <p className="mt-3 font-[family-name:var(--font-display)] text-xl italic text-[#0f3d26]/85 sm:text-2xl lg:mt-[1.2vw] lg:text-[clamp(1rem,1.75vw,2.2rem)]">
            Photography &amp; Videography
          </p>

          {/* Description */}
          <p className="mt-2 max-w-sm text-base leading-relaxed text-[#0f3d26]/75 sm:text-lg lg:mt-[1vw] lg:max-w-none lg:text-[clamp(0.75rem,1.25vw,1.5rem)]">
            Turning your special moments
            <br />
            into timeless memories.
          </p>

          {/* Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-[1.8vw] lg:gap-[1vw]">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-[#0f3d26] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#e8b93a] hover:text-[#0f3d26] sm:text-base lg:px-[1.9vw] lg:py-[1.1vw] lg:text-[clamp(0.75rem,1.1vw,1.35rem)]"
            >
              Explore Our Work
              <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-[#0f3d26] px-6 py-3 text-sm font-semibold text-[#0f3d26] transition-colors hover:bg-[#0f3d26] hover:text-white sm:text-base lg:px-[1.9vw] lg:py-[1.1vw] lg:text-[clamp(0.75rem,1.1vw,1.35rem)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}