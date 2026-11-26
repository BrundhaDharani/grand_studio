// src/components/common/Button.tsx
import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "gold" | "green" | "outline" | "outlineLight";
type Size = "sm" | "md" | "lg";

type Props = {
  children: ReactNode;
  href?: string; // if given, it renders a link; otherwise a <button>
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean; // open in a new tab (WhatsApp, Instagram, Maps...)
  type?: "button" | "submit";
  onClick?: () => void;
};

const variants: Record<Variant, string> = {
  gold: "bg-gradient-to-b from-[#f8dc82] to-[#d4a62a] text-[#0b3d2e] shadow-md hover:brightness-105",
  green: "bg-[#0f3d26] text-white shadow-md hover:bg-[#145233]",
  outline: "border-2 border-[#c9962c] text-[#0f3d26] hover:bg-[#c9962c] hover:text-white",
  outlineLight: "border-2 border-[#e6c36a] bg-[#06240f]/60 text-white backdrop-blur-sm hover:bg-[#e6c36a] hover:text-[#06240f]",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2 text-sm",
  md: "px-7 py-3 text-sm sm:text-base",
  lg: "px-9 py-4 text-base sm:text-lg",
};

export default function Button({
  children,
  href,
  variant = "gold",
  size = "md",
  className = "",
  external = false,
  type = "button",
  onClick,
}: Props) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition active:scale-95 ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    const isOutside = external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    return isOutside ? (
      <a
        href={href}
        className={classes}
        {...(external || href.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    ) : (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}