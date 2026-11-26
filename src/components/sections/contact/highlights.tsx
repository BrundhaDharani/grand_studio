"use client";

import { useEffect, useRef, useState } from "react";

const IMG = "/images/gallery%20img/contact-img.png";
const SPEED = 0.6; // auto-move pixels per frame (bigger = faster)

// card position inside the image (fractions of the image)
const W = 0.313;
const H = 0.506;
const TOP = 0.271;

const items = [
  { left: 0.024, title: "Quick Response" },
  { left: 0.351, title: "Flexible Scheduling" },
  { left: 0.667, title: "Personalised Support" },
];

// Each card is a crop of the image + the title written on top as real text
function Card({ it }: { it: (typeof items)[number] }) {
  return (
    <div
      role="img"
      aria-label={it.title}
      className="relative w-[280px] shrink-0 select-none overflow-hidden rounded-2xl shadow-md [container-type:inline-size] sm:w-[340px] md:w-[400px]"
      style={{
        aspectRatio: `${W * 1063} / ${H * 354}`,
        backgroundImage: `url('${IMG}')`,
        backgroundRepeat: "no-repeat",
        backgroundSize: `${100 / W}% ${100 / H}%`,
        backgroundPosition: `${(it.left / (1 - W)) * 100}% ${(TOP / (1 - H)) * 100}%`,
      }}
    >
      <h3 className="pointer-events-none absolute bottom-[17%] left-[7.5%] w-[42%] font-sans font-bold leading-[1.15] text-[#0b3d2e] [font-size:6.4cqw]">
        {it.title}
      </h3>
    </div>
  );
}

export default function ContactHighlights() {
  // 4 copies so the loop never runs out (we stay inside copies 2-3)
  const loop = [...items, ...items, ...items, ...items];

  const ref = useRef<HTMLDivElement>(null);
  const pos = useRef(0); // the ONE true scroll position
  const glide = useRef(0); // pixels still to move (arrow buttons)
  const paused = useRef(false); // mouse is over / finger is touching
  const touchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drag = useRef({ active: false, startX: 0, startPos: 0 });
  const [dragging, setDragging] = useState(false);

  // width of ONE set of 3 cards (exact, includes gaps)
  function setWidth() {
    const el = ref.current;
    if (!el || el.children.length <= items.length) return 0;
    const a = el.children[0] as HTMLElement;
    const b = el.children[items.length] as HTMLElement;
    return b.offsetLeft - a.offsetLeft;
  }

  // keep position between 1 set and 2 sets; returns how much we jumped
  function normalize() {
    const L = setWidth();
    if (!L) return 0;
    if (pos.current >= 2 * L) {
      pos.current -= L;
      return -L;
    }
    if (pos.current < L) {
      pos.current += L;
      return L;
    }
    return 0;
  }

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    pos.current = setWidth();
    el.scrollLeft = pos.current;

    let raf = 0;
    const tick = () => {
      let own = false; // are WE moving it this frame?

      if (drag.current.active) {
        own = false; // drag handler sets the position itself
      } else if (glide.current !== 0) {
        const step = glide.current * 0.14;
        pos.current += step;
        glide.current -= step;
        if (Math.abs(glide.current) < 0.5) {
          pos.current += glide.current;
          glide.current = 0;
        }
        own = true;
      } else if (!paused.current && !reduce) {
        pos.current += SPEED;
        own = true;
      }

      if (own) {
        normalize();
        el.scrollLeft = pos.current;
        pos.current = el.scrollLeft; // browser may round, stay in sync
      } else {
        // user is scrolling (swipe / trackpad / wheel): follow them
        pos.current = el.scrollLeft;
        const jump = normalize();
        if (jump) el.scrollLeft = pos.current;
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- mouse drag ----------
  function onDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return; // touch uses native swipe
    glide.current = 0;
    drag.current = {
      active: true,
      startX: e.clientX,
      startPos: ref.current!.scrollLeft,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  }
  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!drag.current.active) return;
    const el = ref.current!;
    pos.current = drag.current.startPos - (e.clientX - drag.current.startX);
    const jump = normalize();
    drag.current.startPos += jump; // keep drag smooth when the loop wraps
    el.scrollLeft = pos.current;
  }
  function endDrag(e?: React.PointerEvent<HTMLDivElement>) {
    if (e && e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    drag.current.active = false;
    setDragging(false);
  }

  // ---------- arrow buttons ----------
  function nudge(dir: 1 | -1) {
    const el = ref.current;
    if (!el) return;
    const card = el.children[0] as HTMLElement | undefined;
    const step = (card?.offsetWidth ?? 300) + 20; // card width + gap
    glide.current += dir * step;
  }

  // ---------- pause / resume ----------
  function pause() {
    if (touchTimer.current) clearTimeout(touchTimer.current);
    paused.current = true;
  }
  function resume(delay = 0) {
    if (touchTimer.current) clearTimeout(touchTimer.current);
    touchTimer.current = setTimeout(() => (paused.current = false), delay);
  }

  return (
    <section
      className="relative w-full overflow-hidden bg-[#fff4d6] py-10 md:py-14"
      onMouseEnter={pause}
      onMouseLeave={() => resume(0)}
      onTouchStart={pause}
      onTouchEnd={() => resume(1500)}
    >
      <div
        ref={ref}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`flex gap-5 overflow-x-auto px-5 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ touchAction: "pan-x pan-y", scrollBehavior: "auto" }}
      >
        {loop.map((it, i) => (
          <Card key={`${it.title}-${i}`} it={it} />
        ))}
      </div>

      {/* Arrow buttons */}
      <button
        type="button"
        onClick={() => nudge(-1)}
        aria-label="Previous"
        className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#d4a62a] bg-[#0b3d2e] text-xl text-[#f8e3a1] shadow-lg transition hover:scale-110"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => nudge(1)}
        aria-label="Next"
        className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#d4a62a] bg-[#0b3d2e] text-xl text-[#f8e3a1] shadow-lg transition hover:scale-110"
      >
        ›
      </button>
    </section>
  );
}