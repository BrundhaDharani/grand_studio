import Link from "next/link";

export default function AboutUs() {
  return (
    <section className="bg-[#fbf3d9]">
      <div className="relative mx-auto max-w-[1600px]">
        {/* Banner image: camera on the left, empty cream area on the right for text.
            Tip: rename "Warm Banner.png" to "warm-banner.png" and update the path. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/aboutphotos/Warm%20Banner.png"
          alt="Camera with studio lights, Ponvizha Grand Studio"
          className="block h-44 w-full object-cover object-left sm:h-56 lg:h-auto"
        />

        {/* Text sits between the image curve (left) and the faint camera outline (right).
            Font sizes use vw so the layout scales exactly like the image. */}
        <div className="px-5 py-8 lg:absolute lg:inset-y-0 lg:left-[51%] lg:right-[14%] lg:flex lg:items-center lg:px-0 lg:py-0">
          <div>
            {/* Label with gold lines */}
            <p className="flex items-center gap-3 text-xs font-medium tracking-[0.3em] text-[#0f3d26] sm:text-sm lg:text-[clamp(0.65rem,0.8vw,0.95rem)]">
              <span className="h-px w-8 bg-[#c99a1f] lg:w-[3vw]" />
              ABOUT US
              <span className="h-px w-8 bg-[#c99a1f] lg:w-[3vw]" />
            </p>

            {/* Heading */}
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.2] text-[#0f3d26] sm:text-4xl lg:mt-[0.8vw] lg:text-[clamp(1.4rem,1.9vw,3.5rem)]">
              <span className="block">Welcome to</span>
              <span className="block">
                <span className="font-[family-name:var(--font-tamil)]">
                  பொன்விழா
                </span>{" "}
                Grand Studio
              </span>
            </h2>

            {/* Description: 3 lines on large screens, like the design */}
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#0f3d26]/80 sm:text-lg lg:mt-[1vw] lg:max-w-none lg:text-[clamp(0.75rem,1vw,1.25rem)]">
              We are passionate about capturing life&rsquo;s most beautiful
              <br className="hidden lg:block" />{" "}
              moments with creativity and care. From weddings to events,
              <br className="hidden lg:block" />{" "}
              we turn your special moments into everlasting memories.
            </p>

            {/* Button */}
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0f3d26] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#e8b93a] hover:text-[#0f3d26] sm:text-base lg:mt-[1.4vw] lg:px-[1.6vw] lg:py-[0.7vw] lg:text-[clamp(0.7rem,0.85vw,1rem)]"
            >
              Know More About Us
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}