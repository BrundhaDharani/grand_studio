// src/components/common/Card.tsx
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  tone?: "light" | "dark"; // light = cream card, dark = green card
  hover?: boolean; // lift up on hover
  padding?: boolean; // false = no inner space (for cards with a header band)
  className?: string;
};

export default function Card({
  children,
  tone = "light",
  hover = true,
  padding = true,
  className = "",
}: Props) {
  const look =
    tone === "dark"
      ? "bg-gradient-to-b from-[#0a4a30] to-[#062d1c] text-white border-[#e6c36a]/70"
      : "bg-[#fffaf0] text-[#0f3d26] border-[#e3b341]/60";

  return (
    <div
      className={`rounded-3xl border shadow-md ${padding ? "p-6" : ""} ${look} ${
        hover ? "transition duration-300 hover:-translate-y-1 hover:shadow-xl" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}