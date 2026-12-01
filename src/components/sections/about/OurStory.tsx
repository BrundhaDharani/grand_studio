import CountUp from "@/components/common/CountUp";

// File name is "studio banne.png" (%20 is the space)
const BANNER = "/images/aboutphotos/studio%20banne.png";

const STORY =
  "Ponvizha Grand Studio began with a simple vision \u2014 to capture life\u2019s most beautiful moments with creativity, care, and a cinematic touch. What started as a passion for photography has now grown into a trusted brand for weddings, events, and premium albums.";

// Replace these with your real numbers.
// "x" is the position under each icon in the banner (desktop)
const STATS = [
  { icon: "camera", value: "500+", label: "Events Covered", x: "37.2%" },
  { icon: "people", value: "300+", label: "Happy Clients", x: "53.8%" },
  { icon: "calendar", value: "10+", label: "Years of Experience", x: "71.2%" },
  { icon: "award", value: "100%", label: "Client Satisfaction", x: "89.2%" },
] as const;

const ICONS: Record<string, React.ReactNode> = {
  camera: (
    <>
      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16 14.2c2.8.3 5 2.6 5 5.8" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="M8.5 14.5L7 21l5-3 5 3-1.5-6.5" />
    </>
  ),
};

export default function StudioHighlights() {
  return (
    <section className="bg-[#fdf6e8]">
      {/* ---------- DESKTOP (lg and up) ---------- */}
      <div
        className="relative mx-auto hidden max-w-[1600px] lg:block"
        style={{ containerType: "inline-size" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BANNER}
          alt="Ponvizha Grand Studio photography studio"
          className="block h-auto w-full"
        />

        {/* Story: right side of the gold line */}
        <div className="absolute left-[57%] right-[8%] top-[8%] flex h-[53%] flex-col justify-center">
          <h2 className="font-[family-name:var(--font-display)] text-[2.8cqw] font-bold leading-tight text-[#0f3d26]">
            Our Story
          </h2>
          <p className="mt-[0.8cqw] text-[1.15cqw] leading-[1.65] text-[#0f3d26]/90">
            {STORY}
          </p>
        </div>

        {/* Heading inside the green badge */}
        <div className="absolute left-[8%] top-[66%] flex h-[30%] w-[14.8%] items-center justify-center text-center">
          <h3 className="font-[family-name:var(--font-display)] text-[1.4cqw] font-bold leading-snug text-white">
            Our Experience
            <br />
            <span className="text-[#f3d27a]">in Numbers</span>
          </h3>
        </div>

        {/* Numbers under the icons */}
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className="absolute top-[80.5%] flex w-[16%] -translate-x-1/2 flex-col items-center text-center"
            style={{ left: s.x }}
          >
            <span className="font-[family-name:var(--font-display)] text-[1.8cqw] font-bold leading-none text-[#0f3d26]">
              <CountUp value={s.value} delay={i * 150} />
            </span>
            <span className="mt-[0.3cqw] text-[0.9cqw] font-bold leading-tight text-[#7a5a0a]">
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* ---------- PHONE / TABLET (below lg) ---------- */}
      <div className="lg:hidden">
        {/* Only the framed studio photo */}
        <div className="relative mx-auto aspect-[2.62/1] w-full max-w-2xl overflow-hidden sm:mt-6 sm:rounded-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BANNER}
            alt="Ponvizha Grand Studio photography studio"
            className="absolute -top-[6%] left-0 w-[192%] max-w-none"
          />
        </div>

        {/* Story */}
        <div className="px-5 pb-10 pt-8 text-center sm:px-10">
          <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#0f3d26] sm:text-5xl">
            Our Story
          </h2>

          {/* Gold divider */}
          <div className="mx-auto mt-3 flex items-center justify-center gap-2" aria-hidden="true">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#c99a1f]" />
            <span className="h-2 w-2 rotate-45 bg-[#e3b341]" />
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#c99a1f]" />
          </div>

          <p className="mx-auto mt-5 max-w-xl text-[17px] font-medium leading-8 text-[#08301d] sm:text-lg">
            {STORY}
          </p>
        </div>

        {/* Numbers */}
        <div className="rounded-t-[2.5rem] border-t-2 border-[#e3b341] bg-[#0f3d26] px-4 pb-12 pt-8 sm:px-8">
          <h3 className="text-center font-[family-name:var(--font-display)] text-2xl font-bold text-white">
            Our Experience <span className="text-[#f3d27a]">in Numbers</span>
          </h3>

          <div className="mx-auto mt-6 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="flex flex-col items-center rounded-2xl border-2 border-[#e3b341] bg-[#fff8e7] px-2 py-5 text-center shadow-lg shadow-black/30"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0f3d26]">
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#f3d27a"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {ICONS[s.icon]}
                  </svg>
                </div>
                <span className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold leading-none text-[#0f3d26]">
                  <CountUp value={s.value} delay={i * 150} />
                </span>
                <span className="mt-2 text-sm font-bold leading-snug text-[#7a5a0a]">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}