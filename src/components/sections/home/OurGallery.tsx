import Link from "next/link";
import { services } from "@/data/services";

export default function ServiceHighlights() {
  return (
    <section
      className="bg-[#fdf3e2] px-5 py-12 sm:py-16 lg:bg-[url('/images/Background/Elegant%20Botanical%20Wave%20Banner.png')] lg:bg-[length:100%_100%] lg:bg-center lg:bg-no-repeat lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* heading: unga original code appadiye */}

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex min-h-[15rem] flex-col items-center justify-center rounded-2xl border border-[#e3b341]/70 bg-[#fffdf7] px-6 py-10 text-center shadow-md ring-1 ring-inset ring-[#f3dfa0] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold leading-snug text-[#0f3d26] transition-colors group-hover:text-[#c99a1f]">
                {s.title}
              </h3>
              <p className="mt-5 font-[family-name:var(--font-display)] text-base leading-relaxed text-[#7a6a22]">
                ({s.subtitle})
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}