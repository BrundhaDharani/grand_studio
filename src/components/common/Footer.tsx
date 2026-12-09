import Link from "next/link";

const PHONE_DISPLAY = "+91 63822 02582";
const PHONE_LINK = "tel:+916382202582";
const INSTAGRAM_URL = "https://www.instagram.com/ponvizha_grand_studio/";
const INSTAGRAM_HANDLE = "@ponvizha_grand_studio";

/* Developer credit (bottom of the footer) */
const DEVELOPER_NAME = "JAAZ DIGITAL";
const DEVELOPER_URL =
  "https://jaazdigital.com/?utm_source=ponvizha_grand_studio&utm_medium=referral&utm_campaign=client_footer";

/* Logo (same settings as the navbar) */
const LOGO_SRC = "/images/brand/logo.png";
const LOGO_ZOOM = 1;
const SHOW_LOGO_TEXT = true;

// Fill these in if you want them shown (empty = hidden)
const ADDRESS = "";
const EMAIL = "";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const services = [
  { name: "Wedding Photography", href: "/services/wedding" },
  { name: "Cinematic Videography", href: "/services/cinematic" },
  { name: "Pre-Wedding & Outdoor Shoots", href: "/services/prewedding" },
  { name: "Luxury Albums & Drone", href: "/services/albums" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0f3d26] text-white lg:bg-[#fdf8ef]">
      {/* Shaped background: only on large screens */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-[length:100%_118%] bg-center bg-no-repeat lg:block"
        style={{
          backgroundImage:
            'url("/images/Background/Dark%20Green%20Botanical%20Banner.png")',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-12 lg:px-24 lg:pb-12 lg:pt-20">
        {/* Mobile: brand full width, then links/services side by side, then contact.
            Desktop: 4 even columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="Ponvizha Grand Studio - Home"
              className="flex items-center gap-3"
            >
              <span className="relative block h-[4.5rem] w-[4.5rem] shrink-0 overflow-hidden rounded-full border-2 border-[#e8b93a] bg-white shadow-md">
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
                  <span className="block font-[family-name:var(--font-tamil)] text-2xl font-semibold text-white">
                    பொன்விழா
                  </span>
                  <span className="block text-sm font-semibold tracking-wide text-[#e8b93a]">
                    GRAND STUDIO
                  </span>
                </span>
              )}
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/80">
              Capturing your big day with timeless stories. Wedding photography,
              cinematic films and handcrafted albums.
            </p>
          </div>

          {/* Quick links: centered on desktop */}
          <div className="lg:text-center">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#e8b93a]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-white/85 transition-colors hover:text-[#e8b93a]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#e8b93a]">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.name}>
                  <Link
                    href={s.href}
                    className="text-white/85 transition-colors hover:text-[#e8b93a]"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#e8b93a]">
              Get In Touch
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li>
                <a
                  href={PHONE_LINK}
                  className="flex items-center gap-2 transition-colors hover:text-[#e8b93a]"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
                  </svg>
                  {PHONE_DISPLAY}
                </a>
              </li>
              {EMAIL && (
                <li>
                  <a href={`mailto:${EMAIL}`} className="transition-colors hover:text-[#e8b93a]">
                    {EMAIL}
                  </a>
                </li>
              )}
              {ADDRESS && <li className="max-w-[16rem] leading-relaxed">{ADDRESS}</li>}
            </ul>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#e8b93a] px-5 py-2.5 text-sm font-semibold text-[#0f3d26] transition-colors hover:bg-white"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              {INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>

        {/* Bottom bar: extra right padding on desktop so the floating buttons don't cover the text */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-5 text-center text-xs text-white/70 sm:flex-row lg:pr-20">
          <p>&copy; 2026 Ponvizha Grand Studio. All rights reserved.</p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href={DEVELOPER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#ff7a00] underline-offset-4 transition-colors hover:text-[#ff9a3d] hover:underline"
            >
              {DEVELOPER_NAME}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}