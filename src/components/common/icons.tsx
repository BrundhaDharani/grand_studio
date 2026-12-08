import type { CSSProperties, JSX } from "react";

type IconProps = { className?: string; style?: CSSProperties };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export type IconType = (props: IconProps) => JSX.Element;

export const PhoneIcon: IconType = ({ className, style }) => (
  <svg {...base} className={className} style={style}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);
export const MailIcon: IconType = ({ className, style }) => (
  <svg {...base} className={className} style={style}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
export const PinIcon: IconType = ({ className, style }) => (
  <svg {...base} className={className} style={style}>
    <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" />
    <circle cx="12" cy="9" r="2.6" />
  </svg>
);
export const UserIcon: IconType = ({ className, style }) => (
  <svg {...base} className={className} style={style}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);
export const ChatIcon: IconType = ({ className, style }) => (
  <svg {...base} className={className} style={style}>
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
  </svg>
);
export const ArrowIcon: IconType = ({ className, style }) => (
  <svg {...base} strokeWidth={2.2} className={className} style={style}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);