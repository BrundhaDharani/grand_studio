import CountUp from "@/components/common/CountUp";

// File name is "studio banne.png" (%20 is the space)
const BANNER = "/images/aboutphotos/studio%20banne.png";
const LOGO_SRC = "/images/brand/logo.png";

// Highlighted words are wrapped in <Mark>
function Mark({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-sm bg-gradient-to-t from-[#f3d27a]/70 to-transparent px-[0.15em] font-bold text-[#0f3d26]">
      {children}
    </span>
  );
}

const STORY = (
  <>
    Ponvizha Grand Studio began with a simple vision &mdash; to capture{" "}
    <Mark>life&rsquo;s most beautiful moments</Mark> with creativity, care, and a{" "}
    <Mark>cinematic touch</Mark>. What started as a passion for photography has
    now grown into a trusted brand for{" "}
    <Mark>weddings, events, and premium albums</Mark>.
  </>
);

const CHIPS = ["Weddings", "Cinematic Films", "Premium Albums", "Drone Shots"];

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
        <div className="absolute left-[57%] right-[7%] top-[6%] flex h-[56%] flex-col justify-center">
          {/* Sparkle decorations */}
          <span
            aria-hidden="true"
            className="absolute right-[2%] top-[2%] text-[#e3b341]"
            style={{ fontSize: "1.8cqw" }}
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="absolute right-[12%] top-[10%] text-[#f3d27a]"
            style={{ fontSize: "0.9cqw" }}
          >
            ✦
          </span>

          {/* Eyebrow: stars */}
          <p
            className="flex items-center font-semibold uppercase text-[#b8860b]"
            style={{ fontSize: "0.8cqw", letterSpacing: "0.22em", gap: "0.6cqw" }}
          >
            <span className="text-[#e3b341]" style={{ letterSpacing: "0.15em" }}>
              ★★★★★
            </span>
            Our Journey
          </p>

          {/* Logo + heading */}
          <div className="flex items-center" style={{ gap: "1.1cqw", marginTop: "0.7cqw" }}>
            <span
              className="relative block shrink-0 overflow-hidden rounded-full border-2 border-[#e3b341] bg-white shadow-lg ring-4 ring-[#f3d27a]/40"
              style={{ width: "4.2cqw", height: "4.2cqw" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO_SRC} alt="Ponvizha Grand Studio logo" className="h-full w-full object-cover" />
            </span>
            <h2
              className="font-[family-name:var(--font-display)] font-bold leading-tight text-[#0f3d26]"
              style={{ fontSize: "2.8cqw" }}
            >
              Our Story
            </h2>
          </div>

          {/* Gold divider with diamond */}
          <div className="flex items-center" style={{ gap: "0.6cqw", margin: "1cqw 0" }} aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-[#c99a1f] to-transparent" />
            <span className="rotate-45 bg-[#e3b341]" style={{ width: "0.6cqw", height: "0.6cqw" }} />
            <span className="h-px w-[3cqw] bg-gradient-to-l from-[#c99a1f] to-transparent" />
          </div>

          {/* Story text with highlights */}
          <p className="leading-[1.7] text-[#0f3d26]/90" style={{ fontSize: "1.1cqw" }}>
            {STORY}
          </p>

          {/* Chips */}
          <div className="flex flex-wrap" style={{ gap: "0.6cqw", marginTop: "1.2cqw" }}>
            {CHIPS.map((c) => (
              <span
                key={c}
                className="rounded-full border border-[#e3b341] bg-[#fff8e7] font-semibold text-[#0f3d26] shadow-sm"
                style={{ fontSize: "0.85cqw", padding: "0.35cqw 1cqw" }}
              >
                <span className="text-[#c99a1f]">✦</span> {c}
              </span>
            ))}
          </div>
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
          {/* Logo */}
          <span className="mx-auto block h-16 w-16 overflow-hidden rounded-full border-2 border-[#e3b341] bg-white shadow-lg ring-4 ring-[#f3d27a]/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_SRC} alt="Ponvizha Grand Studio logo" className="h-full w-full object-cover" />
          </span>

          {/* Stars */}
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.22em] text-[#b8860b]">
            <span className="mr-2 tracking-[0.15em] text-[#e3b341]">★★★★★</span>
            Our Journey
          </p>

          <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl font-bold text-[#0f3d26] sm:text-5xl">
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

          {/* Chips */}
          <div className="mx-auto mt-6 flex max-w-xl flex-wrap justify-center gap-2">
            {CHIPS.map((c) => (
              <span
                key={c}
                className="rounded-full border border-[#e3b341] bg-[#fff8e7] px-4 py-1.5 text-sm font-semibold text-[#0f3d26] shadow-sm"
              >
                <span className="text-[#c99a1f]">✦</span> {c}
              </span>
            ))}
          </div>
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