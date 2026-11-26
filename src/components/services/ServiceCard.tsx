import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

export type Service = {
  id: string;
  title: string;
  text: string;
  from: string;
  video?: string;
};

/* Positions are % of the background image */
const layouts = {
  // green frame on the LEFT, text on the right
  left: {
    bg: "/images/services%20img/servicess%20gried.png",
    vars: {
      "--vl": "6.8%", "--vt": "14.5%", "--vw": "39.8%", "--vh": "64.5%", // video
      "--tl": "53%", "--tw": "42%", // text
    },
  },
  // green frame on the RIGHT, text on the left
  right: {
    bg: "/images/services%20img/right%20imges.png",
    vars: {
      "--vl": "51.6%", "--vt": "13%", "--vw": "43.3%", "--vh": "66%",
      "--tl": "14%", "--tw": "34%",
    },
  },
};

export default function ServiceCard({
  service: s,
  index: i,
  video,
}: {
  service: Service;
  index: number;
  video: string;
}) {
  const L = i % 2 === 1 ? layouts.right : layouts.left;

  return (
    <article
      id={s.id}
      style={L.vars as CSSProperties}
      className="scroll-mt-28 overflow-hidden rounded-3xl border-2 border-[#d4a62a] bg-[#fff4d6] shadow-lg lg:relative lg:aspect-[1060/354] lg:border-0 lg:[container-type:inline-size]"
    >
      {/* Background image (desktop only) */}
      <Image
        src={L.bg}
        alt=""
        fill
        sizes="1400px"
        className="hidden object-cover lg:block"
      />

      {/* Video (inside the green frame on desktop) */}
      <div className="lg:absolute lg:left-[var(--vl)] lg:top-[var(--vt)] lg:h-[var(--vh)] lg:w-[var(--vw)]">
        <video
          src={video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="aspect-video w-full object-cover lg:aspect-auto lg:h-full lg:rounded-[2.2cqw]"
        />
      </div>

      {/* Text (inside the cream area on desktop) */}
      <div className="p-6 lg:absolute lg:left-[var(--tl)] lg:top-[9%] lg:flex lg:h-[52%] lg:w-[var(--tw)] lg:flex-col lg:justify-center lg:p-0">
        <div className="flex flex-wrap items-center gap-3 lg:gap-[1cqw]">
          <span className="text-sm font-semibold tracking-widest text-[#c99a1f] lg:text-[1cqw]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="rounded-full bg-[#fff4d6] px-4 py-1.5 text-sm font-semibold text-[#0f3d26] lg:px-[1cqw] lg:py-[0.3cqw] lg:text-[0.9cqw]">
            {s.from}
          </span>
        </div>

        <h2 className="mt-2 text-3xl font-bold text-[#0f3d26] lg:mt-[0.5cqw] lg:text-[2.3cqw] lg:leading-[1.15]">
          {s.title}
        </h2>

        <p className="mt-3 text-base leading-relaxed text-[#0f3d26]/80 lg:mt-[0.6cqw] lg:line-clamp-3 lg:text-[1cqw] lg:leading-[1.45]">
          {s.text}
        </p>

        <div className="mt-5 flex flex-wrap gap-3 lg:mt-[1cqw] lg:gap-[0.8cqw]">
          <Link
            href="/pricing"
            className="whitespace-nowrap rounded-full bg-[#0f3d26] px-6 py-2.5 font-semibold text-white transition-colors hover:bg-[#e8b93a] hover:text-[#0f3d26] lg:px-[1.6cqw] lg:py-[0.7cqw] lg:text-[0.95cqw]"
          >
            View Pricing
          </Link>
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-full border border-[#0f3d26] px-6 py-2.5 font-semibold text-[#0f3d26] transition-colors hover:bg-[#0f3d26] hover:text-white lg:px-[1.6cqw] lg:py-[0.7cqw] lg:text-[0.95cqw]"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </article>
  );
}