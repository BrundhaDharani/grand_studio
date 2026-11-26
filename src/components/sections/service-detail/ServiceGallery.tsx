"use client";
import { useRef } from "react";
import Image from "next/image";

export default function ServiceGallery({ images, title }: { images: string[]; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  if (images.length === 0) return null;

  const scroll = (dir: 1 | -1) =>
    ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className="px-6 py-10">
      <h2 className="mb-6 text-center text-3xl font-bold text-[#0f3d2e]">{title} Gallery</h2>
      <div className="relative mx-auto max-w-6xl">
        <div
          ref={ref}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((src, i) => (
            <div
              key={src}
              className="relative aspect-[4/5] w-[75%] shrink-0 snap-center overflow-hidden rounded-2xl sm:w-[45%] lg:w-[32%]"
            >
              <Image src={src} alt={`${title} ${i + 1}`} fill className="object-cover" />
            </div>
          ))}
        </div>
        <button onClick={() => scroll(-1)} aria-label="Previous"
          className="absolute left-2 top-1/2 h-11 w-11 -translate-y-1/2 rounded-full bg-black/40 text-2xl text-white hover:bg-black/60">‹</button>
        <button onClick={() => scroll(1)} aria-label="Next"
          className="absolute right-2 top-1/2 h-11 w-11 -translate-y-1/2 rounded-full bg-black/40 text-2xl text-white hover:bg-black/60">›</button>
      </div>
    </section>
  );
}