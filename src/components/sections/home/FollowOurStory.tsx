import Script from "next/script";
import Leaves from "@/components/common/Leaves";

const INSTAGRAM_URL = "https://www.instagram.com/ponvizha_grand_studio/"; // check the spelling
const INSTAGRAM_HANDLE = "@ponvizha_grand_studio";


// Your widget class from Elfsight, e.g. "elfsight-app-1234abcd-...."
const ELFSIGHT_WIDGET_CLASS = "elfsight-app-84bcc358-65ab-4b54-b557-05fc8d4b2afe";

export default function FollowOurStory() {
  return (
    <section className="bg-[#fff4d6] py-16">
      <div className="mx-auto max-w-7xl px-5">
        {/* Heading */}
        <div className="flex items-center justify-center gap-5">
          <span className="hidden h-px w-32 bg-[#c99a1f]/50 sm:block" />
          <div className="text-center">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#0f3d26] sm:text-4xl">
              Follow Our Story
            </h2>
             <Leaves className="-left-10 top-10 hidden h-56 w-56 md:block md:h-72 md:w-72" />
    <Leaves className="-right-10 bottom-0 hidden h-56 w-56 -scale-x-100 md:block md:h-72 md:w-72" />
            <p className="mt-1 text-sm text-[#0f3d26]">Stay Connected on Instagram</p>
          </div>
          <span className="hidden h-px w-32 bg-[#c99a1f]/50 sm:block" />
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          {/* Live Instagram feed */}
          <div className="min-w-0 overflow-hidden rounded-2xl">
            <div className={ELFSIGHT_WIDGET_CLASS} data-elfsight-app-lazy />
          </div>

          {/* Profile card */}
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center gap-3 lg:justify-start">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </span>
              <div className="leading-tight">
                <p className="text-sm text-[#0f3d26]">Follow Us on</p>
                <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0f3d26]">
                  Instagram
                </p>
              </div>
            </div>

            <p className="mt-3 text-sm text-[#0f3d26]">{INSTAGRAM_HANDLE}</p>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#0f3d26] px-6 py-2.5 text-sm font-semibold text-[#0f3d26] transition-colors hover:bg-[#0f3d26] hover:text-white"
            >
              View Profile <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>

      {/* Elfsight script, loads once after the page is ready */}
      <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
    </section>
  );
}