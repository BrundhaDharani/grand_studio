"use client";
import { useState } from "react";

export default function HeroVideoLoop({ videos }: { videos: string[] }) {
  const [index, setIndex] = useState(0);
  if (videos.length === 0) return null;

  const next = () => setIndex((i) => (i + 1) % videos.length);

  return (
    <>
      {/* Video */}
      <video
        key={videos[index]}
        src={videos[index]}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={next}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Green to gold brand overlay */}
      <div className="absolute inset-0 bg-[#0f3d2e]/75 md:bg-transparent md:bg-gradient-to-r md:from-[#0b3d1e]/95 md:via-[#0f3d2e]/65 md:to-[#b8860b]/25" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0b3d1e]/80 to-transparent" />

      {/* Gold lines (top and bottom) */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#d4a63a] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#d4a63a] to-transparent" />

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {videos.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Video ${i + 1}`}
            className={`h-2.5 rounded-full border border-[#d4a63a] transition-all ${
              i === index ? "w-8 bg-[#d4a63a]" : "w-2.5 bg-transparent"
            }`}
          />
        ))}
      </div>
    </>
  );
}