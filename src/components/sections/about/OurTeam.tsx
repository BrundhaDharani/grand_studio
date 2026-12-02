const TEAM = [
  { name: "Team Member 01", role: "Lead Photographer", left: "26.4%" },
  { name: "Team Member 02", role: "Cinematographer", left: "45.2%" },
  { name: "Team Member 03", role: "Photo & Video Editor", left: "63.9%" },
  { name: "Team Member 04", role: "Album Designer", left: "83.5%" },
];

export default function Team() {
  return (
    <section className="bg-[#fdf6e8]">
      <div className="overflow-x-auto lg:overflow-visible">
        <div
          className="relative w-[1100px] lg:w-full"
          style={{ containerType: "inline-size" }}
        >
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
            <p
              className="whitespace-nowrap font-[family-name:var(--font-body)] font-semibold uppercase"
              style={{
                color: "#e0b04a",
                fontSize: "0.65cqw",
                letterSpacing: "0.18em",
              }}
            >
              The People Behind the Lens
            </p>

            <h2
              className="font-[family-name:var(--font-display)] italic"
              style={{
                color: "#ffffff",
                fontSize: "2.8cqw",
                lineHeight: 0.95,
                marginTop: "0.6cqw",
              }}
            >
              Meet Our
              <span
                className="block font-bold"
                style={{ color: "#e0b04a" }}
              >
                Team
              </span>
            </h2>

            <div
              style={{
                height: "1px",
                width: "100%",
                margin: "1.2cqw 0",
                background:
                  "linear-gradient(to right, #e0b04a, #e0b04a, transparent)",
              }}
            />

            <p
              className="font-[family-name:var(--font-body)]"
              style={{
                color: "rgba(255,255,255,0.92)",
                fontSize: "0.88cqw",
                lineHeight: 1.6,
              }}
            >
              A passionate team of creatives, storytellers and visual artists
              dedicated to bringing your special moments.
            </p>
          </div>

          {/* Team pills */}
          {TEAM.map((m) => (
            <div
              key={m.name}
              className="absolute flex flex-col items-center justify-center text-center"
              style={{
                left: m.left,
                top: "70.5%",
                height: "6%",
                width: "12.3%",
                padding: "0 0.4cqw",
              }}
            >
              <span
                className="w-full truncate font-[family-name:var(--font-body)] font-extrabold uppercase"
                style={{
                  color: "#0f3d26",
                  fontSize: "0.85cqw",
                  lineHeight: 1.15,
                  letterSpacing: "0.04em",
                }}
              >
                {m.name}
              </span>
              <span
                className="w-full truncate font-[family-name:var(--font-body)] font-medium"
                style={{
                  color: "#2b1f05",
                  fontSize: "0.58cqw",
                  lineHeight: 1.15,
                  marginTop: "0.15cqw",
                }}
              >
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