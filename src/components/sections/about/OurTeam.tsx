/* ---------------------------------------------------------------
   EDIT THESE: names are placeholders. The 4 slots match the 4 frames
   in the banner (camera, video camera, laptop, colour palette).
   Roles are my guess from the pictures. Change them to your real ones.
---------------------------------------------------------------- */
const TEAM = [
  { name: "Team Member 1", role: "Lead Photographer", left: "24.9%" },
  { name: "Team Member 2", role: "Cinematographer", left: "44.8%" },
  { name: "Team Member 3", role: "Photo & Video Editor", left: "63.8%" },
  { name: "Team Member 4", role: "Album Designer", left: "82.9%" },
];

export default function Team() {
  return (
    <section className="bg-[#fdf6e8]">
      {/* Phones/tablets: the same banner at a readable width, swipe sideways.
          From lg up it fits the screen width. */}
      <div className="overflow-x-auto lg:overflow-visible">
        <div className="relative w-[1100px] lg:w-full">
          {/* Tip: rename "B Tools.png" to "team-banner.png" and update this path. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/aboutphotos/B%20Tools.png"
            alt="Meet our team: the people behind the lens"
            className="block h-auto w-full"
          />

          {/* Names inside the 4 empty pills of the banner */}
          {TEAM.map((m) => (
            <div
              key={m.name}
              className="absolute flex w-[12.3%] flex-col items-center justify-center text-center"
              style={{ left: m.left, top: "68.7%", height: "13%" }}
            >
              <span className="font-[family-name:var(--font-display)] text-[12px] font-bold leading-tight text-[#0f3d26] lg:text-[clamp(0.55rem,0.95vw,1.2rem)]">
                {m.name}
              </span>
              <span className="mt-0.5 text-[10px] font-medium leading-tight text-[#c99a1f] lg:mt-[0.15vw] lg:text-[clamp(0.45rem,0.75vw,0.95rem)]">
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