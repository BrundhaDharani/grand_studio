import { HOW_IT_WORKS } from "@/data/process";

const ICONS: Record<string, React.ReactNode> = {
  chat: <path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4h6v3H9zM9 11h6M9 15h6" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
};

export default function HowItWorks() {
  const { kicker, heading, subtitle, steps } = HOW_IT_WORKS;

  return (
    <section
      className="bg-[#fdf3e2] px-5 py-12 sm:py-16 lg:bg-[url('/images/Background/Elegant%20Botanical%20Wave%20Banner.png')] lg:bg-[length:100%_100%] lg:bg-center lg:bg-no-repeat lg:py-20"
      /* The file name has spaces, so each space is written as %20.
         Tip: rename it to elegant-botanical-wave-banner.png and update this path */
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-center text-sm font-semibold tracking-[0.3em] text-[#c99a1f]">
          {kicker}
        </p>
        <h2 className="mx-auto mt-3 max-w-2xl text-center font-[family-name:var(--font-display)] text-3xl font-bold leading-snug text-[#0f3d26] sm:text-4xl">
          {heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-[#0f3d26]/75">
          {subtitle}
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-[#e3b341]/50 bg-white p-6 shadow-md transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fff1c2] text-[#c99a1f]">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {ICONS[s.icon]}
                </svg>
              </span>
              <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-bold text-[#0f3d26]">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0f3d26]/80">
                {s.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}