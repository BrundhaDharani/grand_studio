type Variant = "a" | "b";

type Item = {
  top: string;
  x: string; // distance from the left (or right when mirrored)
  size: number;
  d: number; // animation seconds
  delay: number; // animation delay seconds
  desk?: boolean; // true = only on bigger screens
};

type Dot = Item & { o: number; ring?: boolean };

// Fixed positions (no random values, so no hydration problems)
const DOTS: Dot[] = [
  { top: "7%", x: "6%", size: 18, o: 0.55, d: 8, delay: 0 },
  { top: "13%", x: "13%", size: 10, o: 0.7, d: 7, delay: 1 },
  { top: "20%", x: "4%", size: 32, o: 0.35, ring: true, d: 10, delay: 2 },
  { top: "29%", x: "16%", size: 14, o: 0.55, d: 9, delay: 0.5 },
  { top: "11%", x: "25%", size: 24, o: 0.35, ring: true, d: 9, delay: 3, desk: true },
  { top: "40%", x: "8%", size: 12, o: 0.6, d: 7, delay: 1.5 },
  { top: "5%", x: "36%", size: 12, o: 0.5, d: 8, delay: 2.5, desk: true },
  { top: "17%", x: "46%", size: 8, o: 0.65, d: 6, delay: 0.8, desk: true },
  { top: "52%", x: "3%", size: 26, o: 0.3, ring: true, d: 11, delay: 4, desk: true },
  { top: "66%", x: "13%", size: 10, o: 0.55, d: 8, delay: 1.2 },
  { top: "78%", x: "5%", size: 20, o: 0.4, d: 9, delay: 3.2, desk: true },
  { top: "88%", x: "22%", size: 12, o: 0.5, d: 7, delay: 2.2, desk: true },
  { top: "74%", x: "40%", size: 8, o: 0.6, d: 6, delay: 0.3, desk: true },
  { top: "92%", x: "56%", size: 14, o: 0.45, d: 10, delay: 1.7, desk: true },
];

const STARS: Item[] = [
  { top: "9%", x: "19%", size: 22, d: 4, delay: 0 },
  { top: "24%", x: "30%", size: 14, d: 5, delay: 1.5, desk: true },
  { top: "34%", x: "5%", size: 16, d: 4.5, delay: 2.5 },
  { top: "6%", x: "52%", size: 12, d: 3.5, delay: 0.7, desk: true },
  { top: "46%", x: "22%", size: 12, d: 5, delay: 3, desk: true },
  { top: "62%", x: "7%", size: 20, d: 4, delay: 1, desk: true },
  { top: "82%", x: "30%", size: 14, d: 4.5, delay: 2, desk: true },
  { top: "14%", x: "40%", size: 10, d: 3.8, delay: 1.1, desk: true },
];

function Sparkle({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" />
    </svg>
  );
}

export default function LensBackground({ variant = "a" }: { variant?: Variant }) {
  // variant "b" mirrors everything to the right side
  const mirror = variant === "b";
  const side = mirror ? "right" : "left";

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Fine golden grid */}
      <div className="grid-bg absolute inset-0" />

      {/* Soft golden glows */}
      <div
        className={`absolute -top-24 h-96 w-96 rounded-full bg-[#e8b93a]/25 blur-3xl ${
          mirror ? "-right-24" : "-left-24"
        }`}
      />
      <div
        className={`absolute bottom-0 hidden h-80 w-80 rounded-full bg-[#e8b93a]/20 blur-3xl md:block ${
          mirror ? "-left-20" : "-right-20"
        }`}
      />

      {/* Golden dots */}
      {DOTS.map((p, i) => (
        <span
          key={`dot-${i}`}
          className={`gold-dot absolute rounded-full ${p.desk ? "hidden md:block" : ""} ${
            p.ring
              ? "border border-[#e8b93a] bg-[#e8b93a]/15"
              : "bg-gradient-to-br from-[#f5d47a] to-[#e8b93a] blur-[1.5px]"
          }`}
          style={
            {
              top: p.top,
              [side]: p.x,
              width: p.size,
              height: p.size,
              opacity: p.o,
              "--d": `${p.d}s`,
              "--delay": `${p.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}

      {/* Twinkling stars */}
      {STARS.map((s, i) => (
        <span
          key={`star-${i}`}
          className={`gold-star absolute text-[#e8b93a] ${s.desk ? "hidden md:block" : ""}`}
          style={
            {
              top: s.top,
              [side]: s.x,
              "--d": `${s.d}s`,
              "--delay": `${s.delay}s`,
            } as React.CSSProperties
          }
        >
          <Sparkle size={s.size} />
        </span>
      ))}
    </div>
  );
}