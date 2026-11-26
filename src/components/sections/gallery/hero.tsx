import Image from "next/image";

export default function GalleryHero() {
  return (
    <section className="w-full bg-[#fff4d6]">
      {/* Desktop / tablet */}
      <div
        className="relative mx-auto hidden w-full max-w-[1600px] md:block"
        style={{ aspectRatio: "1536 / 512", containerType: "inline-size" }}
      >
        <Image
          src="/images/gallery%20img/gallaryimg.png"
          alt="Our Gallery"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute" style={{ left: "6%", top: "16%", width: "38%" }}>
          <p
            className="font-semibold uppercase text-[#0b3d2e]"
            style={{ fontSize: "1.2cqw", letterSpacing: "0.35em" }}
          >
            <span className="text-[#b8860b]">—</span> Our{" "}
            <span className="text-[#b8860b]">—</span>
          </p>
          <h1
            className="font-serif font-bold italic leading-none text-[#0b3d2e]"
            style={{ fontSize: "7cqw", marginTop: "0.5cqw" }}
          >
            Gallery
          </h1>
          <p className="text-[#0b3d2e]" style={{ fontSize: "1.6cqw", marginTop: "1cqw" }}>
            A glimpse of the moments we&rsquo;ve captured.
          </p>
          <a
            href="#gallery-grid"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#d4a62a] bg-[#0b3d2e] font-semibold text-white transition hover:bg-[#0f5a43]"
            style={{ fontSize: "1.4cqw", marginTop: "1.6cqw", padding: "0.9cqw 2.2cqw" }}
          >
            Explore the Collection →
          </a>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        <div className="relative h-[240px] w-full">
          <Image
            src="/images/gallery%20img/gallaryimg.png"
            alt="Our Gallery"
            fill
            priority
            sizes="100vw"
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
          <p className="mt-2 text-[#0b3d2e]">
            A glimpse of the moments we&rsquo;ve captured.
          </p>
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