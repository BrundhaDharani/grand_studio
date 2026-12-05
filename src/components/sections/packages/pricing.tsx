// src/components/sections/packages/pricing.tsx
import Link from "next/link";
import Image from "next/image";
import { plans } from "@/data/pricing";

/* Desktop only: where each plan's text sits on pricing.png (in % of the image).
   Keys must match the plan names in src/data/pricing.ts */
type Layout = {
  cx: number; // card center (x)
  textLeft: number; // where the feature text starts (x)
  textWidth: number;
  rowStart: number; // y of the first checkmark row
  rowGap: number; // distance between rows
  fontSize: number; // in cqw (scales with the image)
  light?: boolean; // gold button text on dark button
};

const layouts: Record<string, Layout> = {
  Basic: { cx: 17.2, textLeft: 9.4, textWidth: 20, rowStart: 40.8, rowGap: 5.7, fontSize: 1.05, light: true },
  Premium: { cx: 48.6, textLeft: 39.5, textWidth: 22.5, rowStart: 39.2, rowGap: 4.9, fontSize: 1.0 },
  Elite: { cx: 79.9, textLeft: 71.7, textWidth: 21.5, rowStart: 39, rowGap: 4.33, fontSize: 0.88, light: true },
};

/* Mobile card icons (plan name -> icon) */
const ICONS: Record<string, string> = {
  Basic: "📷",
  Premium: "👑",
  Elite: "💎",
};

const ASPECT = 623 / 822; // image height / width

export default function Pricing() {
  return (
    <section className="w-full px-4 py-10 md:px-8">
      {/* ===== Desktop / tablet: text placed on the image ===== */}
      <div
        className="relative mx-auto hidden w-full max-w-6xl md:block"
        style={{ aspectRatio: "822 / 623", containerType: "inline-size" }}
      >
        <Image
          src="/images/Package/pricing.png"
          alt="Wedding photography packages"
          fill
          priority
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="object-cover"
        />

        {plans.map((p) => {
          const l = layouts[p.name];
          if (!l) return null; // plan has no desktop position yet

          return (
            <div key={p.name}>
              {/* MOST POPULAR ribbon */}
              {p.popular && (
                <span
                  className="absolute -translate-x-1/2 font-bold uppercase tracking-wider text-[#0b3d2e]"
                  style={{ left: `${l.cx}%`, top: "7.2%", fontSize: "1cqw" }}
                >
                  Most Popular
                </span>
              )}

              {/* Title */}
              <div
                className="absolute -translate-x-1/2 text-center font-serif font-bold leading-tight text-[#f8e3a1]"
                style={{ left: `${l.cx}%`, top: "19%" }}
              >
                <div style={{ fontSize: "2.1cqw" }}>{p.name}</div>
                <div style={{ fontSize: "1.7cqw" }}>Package</div>
              </div>

              {/* Price (inside the gold pill) */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 font-serif font-bold text-[#0b3d2e]"
                style={{ left: `${l.cx}%`, top: "31.4%", fontSize: "2cqw" }}
              >
                {p.price}
              </div>

              {/* Features (one per checkmark row) */}
              <ul
                className="absolute text-[#1f2d27]"
                style={{
                  left: `${l.textLeft}%`,
                  width: `${l.textWidth}%`,
                  top: `${l.rowStart - l.rowGap / 2}%`,
                  fontSize: `${l.fontSize}cqw`,
                  lineHeight: 1.2,
                }}
              >
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center font-medium"
                    style={{ height: `${l.rowGap * ASPECT}cqw` }}
                  >
                    {f}
                  </li>
                ))}
              </ul>

              {/* Button (on top of the pill at the bottom) */}
              <Link
                href="/contact"
                className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center font-bold transition hover:scale-105 ${
                  l.light ? "text-[#f8e3a1]" : "text-[#0b3d2e]"
                }`}
                style={{
                  left: `${l.cx}%`,
                  top: "82.3%",
                  width: "21%",
                  height: "6.5%",
                  fontSize: "1.1cqw",
                }}
              >
                {p.cta}
              </Link>
            </div>
          );
        })}
      </div>

      {/* ===== Mobile: ornate gold + green cards ===== */}
      <div className="mx-auto flex max-w-md flex-col gap-12 px-1 pb-24 pt-6 md:hidden">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`relative flex flex-col rounded-t-[3rem] rounded-b-3xl border-[3px] border-[#d4a62a] bg-gradient-to-b from-[#fffdf5] to-[#fdf0cf] shadow-xl ${
              p.popular ? "ring-4 ring-[#d4a62a]/40" : ""
            }`}
          >
            {/* Most popular badge */}
            {p.popular && (
              <span className="absolute -top-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-b from-[#f6d36b] to-[#d4a62a] px-5 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#0b3d2e] shadow-md">
                Most Popular
              </span>
            )}

            {/* Green arched header */}
            <div className="overflow-hidden rounded-t-[2.7rem] bg-[radial-gradient(circle_at_50%_0%,#14612e,#0b3d1e_70%)] px-6 pb-12 pt-9 text-center">
              <div className="text-5xl drop-shadow">{ICONS[p.name] ?? "⭐"}</div>
              <h3 className="mt-2 font-serif text-3xl font-bold text-[#f8e3a1]">{p.name}</h3>
              <p className="font-serif text-xl text-[#f8e3a1]">Package</p>
            </div>

            {/* Gold price pill */}
            <div className="-mt-7 flex justify-center">
              <div className="rounded-2xl border-2 border-[#b8860b] bg-gradient-to-b from-[#fde68a] via-[#e6b830] to-[#c99a1f] px-10 py-3 shadow-lg">
                <span className="font-serif text-3xl font-bold text-[#0b3d2e]">{p.price}</span>
              </div>
            </div>

            {/* Features */}
            <ul className="px-6 py-6">
              {p.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 border-b border-[#e6c066]/60 py-3 text-base font-medium text-[#1f2d27] last:border-b-0"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#d4a62a] bg-[#fdf0cf] text-sm font-bold text-[#0b3d2e]">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            {/* Button */}
            <div className="px-6 pb-7">
              <Link
                href="/contact"
                className={`flex w-full items-center justify-center rounded-full border-2 border-[#d4a62a] py-3.5 text-base font-bold shadow-md transition active:scale-95 ${
                  p.popular
                    ? "bg-gradient-to-b from-[#fde68a] to-[#e6b830] text-[#0b3d2e]"
                    : "bg-[#0b3d2e] text-[#f8e3a1]"
                }`}
              >
                {p.cta}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}