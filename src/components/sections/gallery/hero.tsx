import Image from "next/image";

// Actual file: public/images/gallery img/imaes-banner.png
// (space in folder name = %20)
const BANNER_SRC = "/images/gallery%20img/imaes-banner.png";

// Change this one line to update the paragraph on desktop and mobile
const TAGLINE = "A glimpse of the moments we’ve captured.";

export default function GalleryHero() {
  return (
    <section className="w-full bg-[#fff4d6]">
      {/* Desktop / tablet */}
      <div
        className="relative mx-auto hidden w-full max-w-[1600px] md:block"
        style={{ aspectRatio: "1685 / 576", containerType: "inline-size" }}
      >
        <Image
          src={BANNER_SRC}
          alt="Our Gallery"
          fill
          priority
          sizes="(max-width: 767px) 1px, (max-width: 1600px) 100vw, 1600px"
          className="object-cover"
        />

        {/* Text sits on the dark green area, so colours are light */}
        <div className="absolute" style={{ left: "12%", top: "24%", width: "24%" }}>
          <p
            className="font-semibold uppercase text-[#f5d76e]"
            style={{ fontSize: "1.1cqw", letterSpacing: "0.35em" }}
          >
            <span className="text-[#d4a62a]">—</span> Our{" "}
            <span className="text-[#d4a62a]">—</span>
          </p>

          <h1
            className="font-serif font-bold italic leading-none text-[#fff4d6]"
            style={{ fontSize: "5cqw", marginTop: "0.5cqw" }}
          >
            Gallery
          </h1>

          <p
            className="text-white"
            style={{
              fontSize: "1.3cqw",
              marginTop: "1cqw",
              lineHeight: 1.5,
              maxWidth: "24cqw",
            }}
          >
            {TAGLINE}
          </p>

          <a
            href="#gallery-grid"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#d4a62a] bg-[#d4a62a] font-semibold text-[#0b3d2e] transition hover:bg-[#f5d76e]"
            style={{
              fontSize: "1.2cqw",
              marginTop: "1.6cqw",
              padding: "0.7cqw 1.8cqw",
            }}
          >
            Explore the Collection →
          </a>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        <div className="relative h-[240px] w-full">
          <Image
            src={BANNER_SRC}
            alt="Our Gallery"
            fill
            priority
            sizes="(max-width: 767px) 100vw, 1px"
            className="object-cover object-[75%_center]"
          />
        </div>

        <div className="px-5 py-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#0b3d2e]">
            <span className="text-[#b8860b]">—</span> Our{" "}
            <span className="text-[#b8860b]">—</span>
          </p>
          <h1 className="mt-1 font-serif text-5xl font-bold italic text-[#0b3d2e]">
            Gallery
          </h1>
          <p className="mt-2 text-[#0b3d2e]">{TAGLINE}</p>
          <a
            href="#gallery-grid"
            className="mt-5 inline-block rounded-full bg-[#0b3d2e] px-7 py-3 font-semibold text-white"
          >
            Explore the Collection →
          </a>
        </div>
      </div>
    </section>
  );
}