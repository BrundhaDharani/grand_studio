const WHATSAPP = "9163822 02582";
const PHONE = "+91  63822 02582";
const EMAIL = "hello@ponvizhagrandstudio.com";

const msg = encodeURIComponent(
  "Hello Ponvizha Grand Studio, I would like to know more about your packages."
);

function Svg({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col items-center gap-3 md:right-6">
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${WHATSAPP}?text=${msg}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fc-btn fc-wa relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg"
      >
        <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M16 3C9 3 3.3 8.6 3.3 15.5c0 2.4.7 4.7 1.9 6.600L3 29l7.100-1.800a12.800 12.800 0 0 0 5.900 1.500C23 28.700 28.700 23.100 28.700 16.200 28.700 9.300 23 3 16 3zm0 23.300c-1.900 0-3.800-.5-5.400-1.500l-.4-.2-4.200 1.100 1.100-4.100-.3-.4a10.300 10.300 0 0 1-1.600-5.500C5.200 9.800 10 5.200 16 5.200s10.800 4.600 10.800 10.300S22 26.300 16 26.300zm5.900-7.700c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.200-.2.300-.8 1-1 1.200-.2.200-.4.200-.7.100-1.900-.9-3.100-1.700-4.300-3.700-.3-.6.300-.5.900-1.700.1-.2 0-.4 0-.6l-1-2.300c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.100-.9.400-.3.300-1.200 1.200-1.200 2.900s1.200 3.400 1.400 3.600c.2.200 2.400 3.700 5.800 5.100 2.200.9 3 .9 4.100.8.700-.1 1.900-.8 2.200-1.500.3-.8.300-1.400.2-1.500-.1-.2-.3-.3-.6-.4z" />
        </svg>
      </a>

      {/* Call */}
      <a
        href={`tel:${PHONE}`}
        aria-label="Call us"
        className="fc-btn fc-call relative flex h-14 w-14 items-center justify-center rounded-full bg-[#0b3d2e] text-[#f8e3a1] shadow-lg"
      >
        <Svg>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
        </Svg>
      </a>

      {/* Mail */}
      <a
        href={`mailto:${EMAIL}`}
        aria-label="Email us"
        className="fc-btn fc-mail relative flex h-14 w-14 items-center justify-center rounded-full bg-[#e8b93a] text-[#0b3d2e] shadow-lg"
      >
        <Svg>
          <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm18 2-10 7L2 6" />
        </Svg>
      </a>

      <style>{`
        /* pulse rings + shake for all 3 buttons */
        .fc-btn::before,
        .fc-btn::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          opacity: .5;
          z-index: -1;
          animation: fc-ring 2s ease-out infinite;
        }
        .fc-btn::after { animation-delay: 1s; }

        .fc-wa::before,  .fc-wa::after  { background: #25D366; }
        .fc-call::before, .fc-call::after { background: #0b3d2e; }
        .fc-mail::before, .fc-mail::after { background: #e8b93a; }

        .fc-btn { animation: fc-shake 3s ease-in-out infinite; }
        .fc-call { animation-delay: .4s; }
        .fc-mail { animation-delay: .8s; }
        .fc-call::before, .fc-mail::before { animation-delay: .4s; }
        .fc-call::after,  .fc-mail::after  { animation-delay: 1.4s; }

        .fc-btn:hover { animation-play-state: paused; transform: scale(1.1); }

        @keyframes fc-ring {
          0%   { transform: scale(1);   opacity: .5; }
          100% { transform: scale(1.9); opacity: 0; }
        }
        @keyframes fc-shake {
          0%, 78%, 100% { transform: rotate(0); }
          82% { transform: rotate(-14deg); }
          86% { transform: rotate(14deg); }
          90% { transform: rotate(-10deg); }
          94% { transform: rotate(10deg); }
          97% { transform: rotate(-4deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .fc-btn, .fc-btn::before, .fc-btn::after { animation: none; }
        }
      `}</style>
    </div>
  );
}