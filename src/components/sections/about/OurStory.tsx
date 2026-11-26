const STORY =
  "Ponvizha Grand Studio began with a simple vision \u2014 to capture life\u2019s most beautiful moments with creativity, care, and a cinematic touch. What started as a passion for photography has now grown into a trusted brand for weddings, events, and premium albums.";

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

/* Small gold leaf next to the "Our Story" heading */
function Leaf({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 24"
      className={className}
      fill="#e8b93a"
      aria-hidden="true"
    >
      <path d="M2 20C10 18 16 12 22 4c1 8 6 12 14 12-6 0-10 2-14 6-4-3-12-3-20-2z" />
      <path d="M26 12c5-1 9-4 12-9 .5 5 3 8 8 9-4 .5-7 2-9 5-3-3-7-5-11-5z" />
    </svg>
  );
}

export default function StudioHighlights() {
  return (
    <section className="bg-[#fdf6e8]">
      <div className="relative mx-auto max-w-[1600px]">
        {/* Banner image. On phones/tablets only the studio photo (left) is shown, cropped;
            from lg up the full banner shows with the text and numbers on top of it.
            Tip: rename "E Photography Banner.png" to "studio-banner.png" and update this path. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/aboutphotos/E%20Photography%20Banner.png"
          alt="Ponvizha Grand Studio photography studio"
          className="hidden h-auto w-full lg:block"
        />

        {/* Phone/tablet: zoom into ONLY the studio photo (top-left of the banner),
            so the empty badge and icon strip below it are cut off */}
        <div className="relative mx-auto aspect-[2.45/1] w-full max-w-2xl overflow-hidden lg:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/aboutphotos/E%20Photography%20Banner.png"
            alt="Ponvizha Grand Studio photography studio"
            className="absolute -left-[4%] -top-[5%] w-[200%] max-w-none"
          />
        </div>

        {/* ---------- DESKTOP (lg and up): text on the empty cream area ---------- */}
        <div className="hidden lg:absolute lg:left-[57%] lg:right-[4%] lg:top-[8%] lg:block">
          <h2 className="flex items-center gap-[0.8vw] font-[family-name:var(--font-display)] text-[clamp(1.4rem,2.6vw,3.2rem)] font-bold leading-tight text-[#0f3d26]">
            Our Story
            <Leaf className="h-[1.8vw] w-[3.6vw]" />
          </h2>
          <p className="mt-[0.9vw] text-[clamp(0.68rem,1.15vw,1.4rem)] leading-[1.6] text-[#0f3d26]/85">
            {STORY}
          </p>
        </div>

        {/* Green badge text (left of the bottom strip) */}
        <div className="hidden lg:absolute lg:bottom-[5%] lg:left-[4.8%] lg:top-[66%] lg:flex lg:w-[23%] lg:flex-col lg:items-center lg:justify-center lg:text-center">
          <span className="font-[family-name:var(--font-display)] text-[clamp(0.85rem,1.6vw,2rem)] font-bold leading-tight text-white">
            Our Experience
            <br />
            in Numbers
          </span>
        </div>

        {/* Numbers under the icons that are already in the image */}
        <div className="hidden lg:absolute lg:bottom-[4%] lg:left-[30%] lg:right-[3%] lg:top-[79%] lg:grid lg:grid-cols-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center justify-start text-center"
            >
              <span className="font-[family-name:var(--font-display)] text-[clamp(0.95rem,1.8vw,2.2rem)] font-bold leading-none text-[#0f3d26]">
                {s.value}
              </span>
              <span className="mt-[0.3vw] text-[clamp(0.5rem,0.8vw,1rem)] font-medium text-[#0f3d26]/80">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- PHONE / TABLET (below lg): normal stacked layout ---------- */}
      <div className="px-5 pb-12 pt-8 sm:px-8 lg:hidden">
        <h2 className="flex items-center gap-3 font-[family-name:var(--font-display)] text-3xl font-bold text-[#0f3d26] sm:text-4xl">
          Our Story
          <Leaf className="h-6 w-12" />
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#0f3d26]/85 sm:text-lg">
          {STORY}
        </p>

        <div className="mt-8 rounded-3xl border border-[#e3b341]/60 bg-[#0f3d26] px-4 py-3 text-center">
          <span className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
            Our Experience in Numbers
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center rounded-2xl border border-[#e3b341]/60 bg-white/80 px-3 py-5 text-center shadow-sm"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#c99a1f"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {ICONS[s.icon]}
              </svg>
              <span className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#0f3d26]">
                {s.value}
              </span>
              <span className="mt-1 text-xs font-medium text-[#0f3d26]/80">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}