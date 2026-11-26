import LensBackground from "./LensBackground";

export default function Band({
  bg,
  variant = "a",
  children,
}: {
  bg: string;
  variant?: "a" | "b";
  children: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden" style={{ backgroundColor: bg }}>
      <LensBackground variant={variant} />
      <div className="relative">{children}</div>
    </div>
  );
}