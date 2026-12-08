import type { CSSProperties, ReactNode } from "react";
import type { IconType } from "@/components/common/icons";

type Props = {
  id: string;
  label: string;
  Icon: IconType;
  error?: string;
  iconAlign?: "center" | "top"; // "top" for textarea
  className?: string;
  children: ReactNode; // the <input> / <textarea>
};

const RED = "#ff3b30";

export function inputClass(hasError: boolean) {
  return [
    "w-full rounded-full bg-[#fffaf0] py-3.5 pl-12 pr-5 text-[15px] text-[#0b3d2e]",
    "placeholder:text-[#0b3d2e]/55 outline-none ring-2 transition",
    hasError ? "ring-transparent" : "ring-transparent focus:ring-[#e6c36a]",
  ].join(" ");
}

// Red border as an inline style, so it always applies
export function inputStyle(hasError: boolean): CSSProperties | undefined {
  return hasError ? { boxShadow: `0 0 0 2px ${RED}` } : undefined;
}

export default function FormField({
  id,
  label,
  Icon,
  error,
  iconAlign = "center",
  className = "",
  children,
}: Props) {
  return (
    <div className={className}>
      <label htmlFor={id} className="relative block">
        <span className="sr-only">{label}</span>
        <Icon
          className={`pointer-events-none absolute left-4 h-5 w-5 ${
            iconAlign === "top" ? "top-4" : "top-1/2 -translate-y-1/2"
          }`}
          style={{ color: error ? RED : "#0b3d2e" }}
        />
        {children}
      </label>

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-2 flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
          style={{ color: "#ff6b61", backgroundColor: "rgba(255,59,48,0.18)" }}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-2h2v2Zm0-4h-2V7h2v6Z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}