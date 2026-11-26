type Props = {
  from: string; // background color of the section ABOVE
  to: string; // background color of the section BELOW
  flip?: boolean;
};

export default function Wave({ from, to, flip = false }: Props) {
  const curve = "M0,50 C240,100 480,0 720,45 C960,90 1200,100 1440,30";

  return (
    <div
      aria-hidden="true"
      className="block w-full leading-[0]"
      style={{ backgroundColor: from, transform: flip ? "scaleY(-1)" : undefined }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-10 w-full md:h-16"
      >
        <path d={`${curve} L1440,120 L0,120 Z`} fill={to} />
        <path
          d={curve}
          fill="none"
          stroke="#e3b341"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}