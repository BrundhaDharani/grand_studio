const TEAM = [
  { name: "Team Member 1", role: "Lead Photographer", left: "26.4%" },
  { name: "Team Member 2", role: "Cinematographer", left: "45.2%" },
  { name: "Team Member 3", role: "Photo & Video Editor", left: "63.9%" },
  { name: "Team Member 4", role: "Album Designer", left: "83.5%" },
];

export default function Team() {
  return (
    <section className="bg-[#fdf6e8]">
      <div className="overflow-x-auto lg:overflow-visible">
        <div className="relative w-[1100px] lg:w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/aboutphotos/B Tools .png"
            alt="Meet our team: the people behind the lens"
            className="block h-auto w-full"
          />

         {/* Left text block */}
<div
  className="absolute flex flex-col justify-center text-left"
  style={{ left: "8%", top: "0%", width: "15%", height: "92%" }}
>
  <p className="whitespace-nowrap font-[family-name:var(--font-body)] text-[9px] font-semibold uppercase tracking-[0.18em] text-[#e0b04a] lg:text-[clamp(0.4rem,0.62vw,0.9rem)]">
    The People Behind the Lens
  </p>

  <h2 className="mt-2 font-[family-name:var(--font-display)] text-[34px] italic leading-[0.95] text-white lg:text-[clamp(1.4rem,2.8vw,3.6rem)]">
    Meet Our
    <span className="block font-bold text-[#e0b04a]">Team</span>
  </h2>

  <div className="my-3 h-px w-full bg-gradient-to-r from-[#e0b04a] via-[#e0b04a] to-transparent lg:my-[1.2vw]" />

  <p className="font-[family-name:var(--font-body)] text-[11px] leading-relaxed text-white/90 lg:text-[clamp(0.55rem,0.88vw,1.1rem)]">
    A passionate team of creatives, storytellers and visual artists
    dedicated to bringing your special moments.
  </p>
</div>

          {/* Team pills */}
          {TEAM.map((m) => (
            <div
              key={m.name}
              className="absolute flex w-[12.3%] flex-col items-center justify-center px-1 text-center"
              style={{ left: m.left, top: "71.5%", height: "5.5%" }}
            >
              <span className="w-full truncate font-[family-name:var(--font-display)] text-[10.5px] font-bold leading-tight text-[#0f3d26] lg:text-[clamp(0.5rem,0.8vw,1rem)]">
                {m.name}
              </span>
              <span className="w-full truncate text-[8.5px] font-semibold leading-tight text-[#8a6410] lg:text-[clamp(0.4rem,0.62vw,0.8rem)]">
                {m.role}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="py-2 text-center text-xs text-[#0f3d26]/60 lg:hidden">
        &larr; Swipe to see all &rarr;
      </p>
    </section>
  );
}