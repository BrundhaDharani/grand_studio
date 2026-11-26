// src/components/sections/packages/pricing.tsx
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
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

      {/* ===== Mobile: stacked cards (shared Card + Button) ===== */}
      <div className="mx-auto flex max-w-md flex-col gap-6 md:hidden">
        {plans.map((p) => (
          <Card
            key={p.name}
            padding={false}
            hover={false}
            className={`overflow-hidden border-2 !border-[#d4a62a] bg-[#fff8e6] ${
              p.popular ? "ring-4 ring-[#d4a62a]/40" : ""
            }`}
          >
            <div className="bg-[#0b3d2e] px-6 py-5 text-center">
              {p.popular && (
                <p className="mb-1 text-xs font-bold uppercase tracking-widest text-[#f8e3a1]">
                  Most Popular
                </p>
              )}
              <h3 className="font-serif text-2xl font-bold text-[#f8e3a1]">
                {p.name} Package
              </h3>
              <p className="mt-2 inline-block rounded-full bg-gradient-to-b from-[#f6d36b] to-[#d4a62a] px-6 py-1 font-serif text-2xl font-bold text-[#0b3d2e]">
                {p.price}
              </p>
            </div>

            <ul className="space-y-2 px-6 py-5 text-sm text-[#1f2d27]">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="text-[#d4a62a]">✔</span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="px-6 pb-6">
              <Button href="/contact" variant="green" className="w-full !text-[#f8e3a1]">
                {p.cta}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}