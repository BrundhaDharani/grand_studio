import CountUp from "@/components/common/CountUp";

// %20 is the space in "studio banner.png"
const BANNER = "/images/aboutphotos/studio%20banner.png";

const STORY =
  "Ponvizha Grand Studio began with a simple vision \u2014 to capture life\u2019s most beautiful moments with creativity, care, and a cinematic touch. What started as a passion for photography has now grown into a trusted brand for weddings, events, and premium albums.";

// Replace these with your real numbers
const STATS = [
  { icon: "camera", value: "500+", label: "Events Covered" },
  { icon: "people", value: "300+", label: "Happy Clients" },
  { icon: "calendar", value: "10+", label: "Years of Experience" },
  { icon: "award", value: "100%", label: "Client Satisfaction" },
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
      <div className="relative mx-auto max-w-[1600px]">
        {/* Desktop: the full banner */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BANNER}
          alt="Ponvizha Grand Studio photography studio"
          className="hidden h-auto w-full lg:block"
        />

        {/* Phone/tablet: show only the framed studio photo */}
        <div className="relative mx-auto aspect-[2.45/1] w-full max-w-2xl overflow-hidden sm:mt-6 sm:rounded-3xl lg:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BANNER}
            alt="Ponvizha Grand Studio photography studio"
            className="absolute -left-[1%] -top-[5%] w-[202%] max-w-none"
          />
        </div>

        {/* ---------- DESKTOP (lg and up): text on the cream area ---------- */}
        <div className="hidden lg:absolute lg:left-[54%] lg:right-[15%] lg:top-[11%] lg:block">
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.4rem,2.6vw,3.2rem)] font-bold leading-tight text-[#0f3d26]">
            Our Story
          </h2>
          <p className="mt-[0.9vw] text-[clamp(0.68rem,1.1vw,1.4rem)] leading-[1.6] text-[#0f3d26]/85">
            {STORY}
          </p>
        </div>

        {/* "Our Experience in Numbers" on the empty green area (left) */}
        <div className="hidden lg:absolute lg:bottom-[4%] lg:left-[9%] lg:top-[66%] lg:flex lg:w-[21%] lg:flex-col lg:items-center lg:justify-center lg:text-center">
          <span className="font-[family-name:var(--font-display)] text-[clamp(0.85rem,1.6vw,2rem)] font-bold leading-tight text-white">
            Our Experience
            <br />
            in Numbers
          </span>
        </div>

        {/* Animated numbers under the icons that are already in the image */}
        <div className="hidden lg:absolute lg:bottom-[3%] lg:left-[30.5%] lg:right-[1%] lg:top-[81%] lg:grid lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className="flex flex-col items-center justify-start text-center">
              <span className="font-[family-name:var(--font-display)] text-[clamp(0.95rem,1.8vw,2.2rem)] font-bold leading-none text-white">
                <CountUp value={s.value} delay={i * 150} />
              </span>
              <span className="mt-[0.3vw] text-[clamp(0.5rem,0.8vw,1rem)] font-medium text-[#f3d27a]">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* ---------- PHONE / TABLET (below lg) ---------- */}
      <div className="lg:hidden">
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