"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type NavLink = { label: string; href: string; mega?: boolean };

const links: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", mega: true },
  { label: "Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

/* Phone number: change it here only */
const PHONE_HREF = "tel:+916382202582";
const PHONE_TEXT = "+91 63822 02582";

/* Logo file: public/images/brand/logo.png */
const LOGO_SRC = "/images/brand/logo.png";
/* 1 = normal. Use 1.1 - 1.2 to zoom in slightly if the logo has empty margin,
   or 0.9 to zoom out if the edges of the logo are being cut. */
const LOGO_ZOOM = 1;
/* Set to false if logo.png already contains the studio name as text */
const SHOW_LOGO_TEXT = true;

/* Edit this list: name, anchor id on the /services page, optional trending badge */
const serviceColumns: { name: string; slug: string; trending?: boolean }[][] = [
  [
    { name: "Wedding Photography", slug: "wedding-photography", trending: true },
    { name: "Candid Photography", slug: "candid-photography" },
    { name: "Traditional Photography", slug: "traditional-photography" },
    { name: "Pre-Wedding Shoot", slug: "pre-wedding-shoot", trending: true },
    { name: "Albums & Magazines", slug: "albums" },
  ],
  [
    { name: "Cinematic Wedding Film", slug: "cinematic-film", trending: true },
    { name: "Cinematic Teaser", slug: "cinematic-teaser" },
    { name: "Drone Coverage", slug: "drone-coverage" },
    { name: "Live Streaming", slug: "live-streaming" },
    { name: "Insta360 Video", slug: "insta360" },
  ],
];

/* Video files inside public/videos/services/ */
const panelVideos = [
  "/videos/services/services-1.mp4",
  "/videos/services/services-2.mp4",
  "/videos/services/services-3.mp4",
];

const chevron = (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const phoneIcon = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
  </svg>
);

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false); // desktop dropdown
  const [mobileServices, setMobileServices] = useState(false); // mobile accordion

  useEffect(() => {
    setOpen(false);
    setMegaOpen(false);
    setMobileServices(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#fff4d6]/95 shadow-sm backdrop-blur">
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-5"
        aria-label="Main navigation"
      >
        {/* Logo (fixed height, auto width: never cropped or zoomed) */}
        <Link
          href="/"
          aria-label="Ponvizha Grand Studio - Home"
          className="flex min-w-0 items-center gap-2 sm:gap-3"
        >
          {/* Circle logo: square box + rounded-full. Image fills it, no zoom. */}
          <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#e3b341] bg-white shadow-sm sm:h-16 sm:w-16 lg:h-[4.5rem] lg:w-[4.5rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LOGO_SRC}
              alt="Ponvizha Grand Studio logo"
              className="h-full w-full object-cover"
              style={{ transform: `scale(${LOGO_ZOOM})` }}
            />
          </span>

          {SHOW_LOGO_TEXT && (
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-[family-name:var(--font-tamil)] text-xl font-semibold text-[#0f3d26] sm:text-2xl">
                பொன்விழா
              </span>
              <span className="block text-xs font-semibold tracking-wide text-[#c99a1f] sm:text-sm">
                GRAND STUDIO
              </span>
            </span>
          )}
        </Link>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active =
              pathname === link.href ||
              (link.mega && pathname.startsWith(link.href + "/"));
            const linkClass = `inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${
              active || (link.mega && megaOpen)
                ? "bg-[#0f3d26] text-white"
                : "text-[#0f3d26] hover:bg-[#0f3d26]/10"
            }`;

            if (!link.mega) {
              return (
                <li key={link.href} className="flex h-20 items-center">
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              );
            }

            /* Services: li is full nav height and NOT positioned, so the
               panel anchors to the sticky <header> and spans its width */
            return (
              <li
                key={link.href}
                className="flex h-20 items-center"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <Link
                  href={link.href}
                  className={linkClass}
                  aria-haspopup="true"
                  aria-expanded={megaOpen}
                  onFocus={() => setMegaOpen(true)}
                >
                  {link.label}
                  <span
                    className={`transition-transform ${megaOpen ? "rotate-180" : ""}`}
                  >
                    {chevron}
                  </span>
                </Link>

                {megaOpen && (
                  <div className="absolute inset-x-0 top-full px-5">
                    <div className="mx-auto grid max-w-7xl overflow-hidden rounded-b-2xl border border-t-0 border-[#e3b341]/50 bg-[#fffaf0] shadow-2xl md:grid-cols-2">
                      {/* LEFT half: stacked videos */}
                      <div className="relative grid h-[22rem] grid-rows-3 bg-[#0f3d26]">
                        {panelVideos.map((src) => (
                          <video
                            key={src}
                            src={src}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            className="h-full w-full border-b border-black/30 object-cover last:border-b-0"
                          />
                        ))}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f3d26]/80 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-5 right-5 text-white">
                          <p className="text-xl font-bold leading-tight">
                            Create your own story with us!
                          </p>
                          <p className="text-sm text-white/80">
                            Made with love in Ponvizha Grand Studio
                          </p>
                          <Link
                            href="/contact"
                            className="mt-2 inline-block text-sm font-semibold text-[#e8b93a] hover:underline"
                          >
                            Enquire now →
                          </Link>
                        </div>
                      </div>

                      {/* RIGHT half: service links */}
                      <div className="grid grid-cols-2 divide-x divide-[#e3b341]/40 px-2 py-8">
                        {serviceColumns.map((col, i) => (
                          <ul key={i} className="space-y-5 px-6">
                            {col.map((s) => (
                              <li key={s.slug}>
                                <Link
                                  href={`/services#${s.slug}`}
                                  className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#0f3d26] transition-colors hover:text-[#c99a1f]"
                                >
                                  {s.name}
                                  {s.trending && (
                                    <span className="rounded bg-[#0f3d26] px-1.5 py-0.5 text-[10px] font-medium text-white">
                                      Trending
                                    </span>
                                  )}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Desktop phone button */}
        <a
          href={PHONE_HREF}
          className="hidden items-center gap-2 rounded-full bg-[#e8b93a] px-5 py-2.5 text-sm font-semibold text-[#0f3d26] shadow transition-colors hover:bg-[#0f3d26] hover:text-white lg:flex"
        >
          {phoneIcon}
          {PHONE_TEXT}
        </a>

        {/* Mobile: phone icon + menu button */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <a
            href={PHONE_HREF}
            aria-label="Call Ponvizha Grand Studio"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e8b93a] text-[#0f3d26] shadow"
          >
            {phoneIcon}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#0f3d26]"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-[#e3b341]/40 bg-[#fff4d6] px-5 pb-6 lg:hidden">
          <ul>
            {links.map((link) => {
              const activeClass =
                pathname === link.href ? "font-semibold text-[#c99a1f]" : "text-[#0f3d26]";

              if (!link.mega) {
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`block border-b border-[#e3b341]/30 py-3.5 text-lg ${activeClass}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li key={link.href} className="border-b border-[#e3b341]/30">
                  <div className="flex items-center justify-between">
                    <Link href={link.href} className={`flex-1 py-3.5 text-lg ${activeClass}`}>
                      {link.label}
                    </Link>
                    <button
                      type="button"
                      aria-label="Show services"
                      aria-expanded={mobileServices}
                      onClick={() => setMobileServices((v) => !v)}
                      className="flex h-11 w-11 items-center justify-center text-[#0f3d26]"
                    >
                      <span className={`transition-transform ${mobileServices ? "rotate-180" : ""}`}>
                        {chevron}
                      </span>
                    </button>
                  </div>

                  {mobileServices && (
                    <ul className="mb-3 space-y-1 rounded-xl bg-white/60 px-4 py-2">
                      {serviceColumns.flat().map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services#${s.slug}`}
                            className="flex items-center gap-2 py-2.5 text-[15px] text-[#0f3d26]"
                          >
                            {s.name}
                            {s.trending && (
                              <span className="rounded bg-[#0f3d26] px-1.5 py-0.5 text-[10px] text-white">
                                Trending
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
          <a
            href={PHONE_HREF}
            className="mt-5 block rounded-full bg-[#e8b93a] py-3 text-center font-semibold text-[#0f3d26]"
          >
            Call {PHONE_TEXT}
          </a>
        </div>
      )}
    </header>
  );
}