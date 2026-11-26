"use client";

// src/components/sections/contact/ContactForm.tsx
import { useState } from "react";

// ====== CHANGE THESE TO YOUR REAL DETAILS ======
const STUDIO = "Ponvizha Grand Studio";
const WHATSAPP = "9163822 02582"; // country code + number, no + or spaces
const PHONE_SHOW = "+91  63822 02582";
const PHONE_LINK = "tel:+9163822 02582";
const EMAIL = "hello@ponvizhagrandstudio.com";
const ADDRESS_1 = "123, Main Road, Palayamkottai,";
const ADDRESS_2 = "Tirunelveli - 627002";
const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Tirunelveli%2C%20Tamil%20Nadu";
// ===============================================

/* ---------- small icons ---------- */
type IconProps = { className?: string };
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};
const PhoneIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);
const MailIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
const PinIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" />
    <circle cx="12" cy="9" r="2.6" />
  </svg>
);
const UserIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);
const ChatIcon = ({ className }: IconProps) => (
  <svg {...base} className={className}>
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
  </svg>
);
const ArrowIcon = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={2.2} className={className}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

/* ---------- left side info ---------- */
const info = [
  { label: "Call Us", lines: [PHONE_SHOW], href: PHONE_LINK, Icon: PhoneIcon },
  { label: "Email Us", lines: [EMAIL], href: `mailto:${EMAIL}`, Icon: MailIcon },
  { label: "Visit Us", lines: [ADDRESS_1, ADDRESS_2], href: MAP_LINK, Icon: PinIcon },
];

/* ---------- shared input styles ---------- */
const inputBox =
  "w-full rounded-full bg-[#fffaf0] py-3.5 pl-12 pr-5 text-[15px] text-[#0b3d2e] placeholder:text-[#0b3d2e]/55 outline-none ring-2 ring-transparent transition focus:ring-[#e6c36a]";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);

    const text =
      `Hello ${STUDIO},\n` +
      `Name: ${f.get("name")}\n` +
      `Phone: ${f.get("phone")}\n` +
      `Email: ${f.get("email") || "-"}\n` +
      `Message: ${f.get("message")}`;

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );

    form.reset();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  }

  return (
    <section
      id="contact-form"
      className="w-full scroll-mt-20 bg-[#fff1dc] px-5 py-14 md:px-10 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_auto_1.15fr] lg:gap-10">
        {/* ============ LEFT: Reach Out to Us ============ */}
        <div>
          <h2 className="text-center font-serif text-4xl font-bold italic leading-tight text-[#0b3d2e] sm:text-5xl lg:text-left">
            Reach Out <span className="text-[#c9962c]">to Us</span>
          </h2>

          <ul className="mt-8">
            {info.map(({ label, lines, href, Icon }, i) => (
              <li key={label}>
                <a
                  href={href}
                  target={label === "Visit Us" ? "_blank" : undefined}
                  rel={label === "Visit Us" ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 py-4"
                >
                  {/* icon tile */}
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-[#d4a62a] bg-gradient-to-b from-[#0f5a3f] to-[#06301f] text-[#f3d27a] shadow-[0_6px_14px_rgba(11,61,46,0.35)] transition group-hover:scale-105 sm:h-16 sm:w-16">
                    <Icon className="h-7 w-7 sm:h-8 sm:w-8" />
                  </span>

                  {/* text */}
                  <span>
                    <span className="block text-lg font-bold text-[#0b3d2e] sm:text-xl">
                      {label}
                    </span>
                    {lines.map((l) => (
                      <span
                        key={l}
                        className="block break-words text-[15px] leading-snug text-[#33463f] sm:text-base"
                      >
                        {l}
                      </span>
                    ))}
                  </span>
                </a>

                {/* gold divider */}
                {i < info.length - 1 && (
                  <div className="ml-[72px] h-px bg-gradient-to-r from-[#d4a62a] to-transparent sm:ml-20" />
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* vertical gold line (desktop only) */}
        <div className="hidden h-72 w-px bg-gradient-to-b from-transparent via-[#d4a62a] to-transparent lg:block" />

        {/* ============ RIGHT: Send us a Message ============ */}
        <div className="relative mt-4 rounded-[32px] bg-gradient-to-br from-[#f6d36b] via-[#b8862b] to-[#f6d36b] p-[3px] shadow-[0_18px_40px_rgba(70,45,0,0.3)] lg:mt-0">
          {/* envelope badge */}
          <div className="absolute -top-6 left-1/2 z-10 flex h-12 w-16 -translate-x-1/2 items-center justify-center rounded-xl bg-gradient-to-b from-[#f8dc82] to-[#d4a62a] text-[#0b3d2e] shadow-md">
            <MailIcon className="h-6 w-6" />
            <span className="absolute -bottom-1.5 h-3 w-3 rotate-45 bg-[#d4a62a]" />
          </div>

          <form
            onSubmit={onSubmit}
            className="rounded-[30px] bg-gradient-to-b from-[#0a4a30] to-[#062d1c] px-5 pb-8 pt-12 sm:px-8"
          >
            <h3 className="text-center font-serif text-3xl font-semibold italic text-[#fff4d6] sm:text-4xl">
              Send us a Message
            </h3>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {/* Name */}
              <label className="relative block">
                <span className="sr-only">Your Name</span>
                <UserIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#0b3d2e]" />
                <input
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your Name"
                  className={inputBox}
                />
              </label>

              {/* Phone */}
              <label className="relative block">
                <span className="sr-only">Phone Number</span>
                <PhoneIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#0b3d2e]" />
                <input
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="Phone Number"
                  className={inputBox}
                />
              </label>

              {/* Email */}
              <label className="relative block sm:col-span-2">
                <span className="sr-only">Email Address</span>
                <MailIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#0b3d2e]" />
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Email Address"
                  className={inputBox}
                />
              </label>

              {/* Message */}
              <label className="relative block sm:col-span-2">
                <span className="sr-only">Your Message</span>
                <ChatIcon className="pointer-events-none absolute left-4 top-4 h-5 w-5 text-[#0b3d2e]" />
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Your Message"
                  className={`${inputBox} resize-none rounded-3xl`}
                />
              </label>
            </div>

            {/* Send button */}
            <div className="mt-6 flex justify-center">
              <button
                type="submit"
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-[#f8dc82] to-[#d4a62a] px-10 py-3.5 text-base font-bold text-[#0b3d2e] shadow-[0_8px_18px_rgba(0,0,0,0.3)] transition hover:scale-[1.03] hover:brightness-105 active:scale-95"
              >
                {sent ? "Sent ✓" : "Send Message"}
                {!sent && <ArrowIcon className="h-5 w-5" />}
              </button>
            </div>

            <p className="mt-3 text-center text-xs text-[#fff4d6]/70">
              Your message opens in WhatsApp so we can reply quickly.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}