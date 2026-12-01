"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  value: string; // e.g. "500+", "100%", "10+"
  duration?: number; // animation time in ms
  delay?: number; // wait before starting, in ms
  className?: string;
};

export default function CountUp({
  value,
  duration = 2000,
  delay = 0,
  className = "",
}: Props) {
  // Split "500+" into prefix "", number 500, suffix "+"
  const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
  const hasNumber = !!match;
  const prefix = match?.[1] ?? "";
  const target = match ? parseFloat(match[2]) : 0;
  const suffix = match?.[3] ?? "";
  const decimals = match && match[2].includes(".") ? match[2].split(".")[1].length : 0;

  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!hasNumber) return;
    const el = ref.current;
    if (!el) return;

    // Respect "reduce motion": show the final number straight away
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCurrent(target);
      return;
    }

    let raf = 0;
    let timer = 0;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3); // starts fast, slows at the end
        setCurrent(target * eased);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    // Start only when the number is visible on screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = window.setTimeout(run, delay);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [hasNumber, target, duration, delay]);

  if (!hasNumber) return <span className={className}>{value}</span>;

  const shown = decimals ? current.toFixed(decimals) : Math.round(current).toString();

  return (
    <span ref={ref} className={`relative inline-block tabular-nums ${className}`} aria-label={value}>
      {/* invisible final value keeps the width fixed, so the layout never jumps */}
      <span className="invisible" aria-hidden="true">
        {value}
      </span>
      <span className="absolute inset-0 text-center" aria-hidden="true">
        {prefix}
        {shown}
        {suffix}
      </span>
    </span>
  );
}