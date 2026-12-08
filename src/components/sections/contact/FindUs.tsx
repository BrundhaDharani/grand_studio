// src/components/sections/contact/FindUs.tsx

// ====== CHANGE THESE TO YOUR REAL DETAILS ======
const ADDRESS_LINE_1 = "4/95 South Street, Vazhaithottam,";
const ADDRESS_LINE_2 = "Thisyenvelai, Tirunelveli - 627 657";
// The map is built from the address above, so you only edit the address once.
// If Google shows the wrong place, replace this with your studio name + address.
const MAP_QUERY = `${ADDRESS_LINE_1} ${ADDRESS_LINE_2}`;
// ===============================================

const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  MAP_QUERY
)}&z=15&output=embed`;
const openUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  MAP_QUERY
)}`;

export default function FindUs() {
  return (
    <section className="relative w-full overflow-hidden bg-[#fff1dc] px-5 pb-16 pt-10 md:px-10 md:pb-20 md:pt-14">
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2 md:gap-14">
        {/* MAP (top on mobile, left on desktop) */}
        <div className="rounded-[28px] bg-gradient-to-br from-[#f3d27a] via-[#c9962c] to-[#f3d27a] p-[3px] shadow-[0_12px_30px_rgba(120,80,0,0.25)]">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-[25px] bg-[#eee]">
            <iframe
              src={embedUrl}
              title="Grand Studio location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        </div>

        {/* TEXT */}
        <div className="text-center md:text-left">
          <h2 className="font-serif text-4xl font-bold italic leading-tight text-[#0b3d2e] sm:text-5xl">
            Find Us <span className="text-[#c9962c]">Here</span>
          </h2>

          {/* gold line */}
          <div className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-gradient-to-r from-[#c9962c] to-transparent md:mx-0" />

          {/* address */}
          <div className="mt-6 flex items-start justify-center gap-3 md:justify-start">
            <svg
              viewBox="0 0 24 24"
              className="mt-1 h-7 w-7 shrink-0 text-[#0b3d2e]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
            </svg>
            <address className="text-left text-lg not-italic leading-snug text-[#1f2f28] sm:text-xl">
              {ADDRESS_LINE_1}
              <br />
              {ADDRESS_LINE_2}
            </address>
          </div>

          {/* button */}
          <a
            href={openUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full border-2 border-[#c9962c] bg-white/40 px-7 py-3 text-base font-semibold text-[#0b3d2e] transition hover:bg-[#c9962c] hover:text-white"
          >
            View on Google Maps
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
        </div>
      </div>

      {/* gold line at the bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-[#c9962c] to-transparent" />
    </section>
  );
}