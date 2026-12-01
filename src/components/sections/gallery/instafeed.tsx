"use client";

import Script from "next/script";
import Leaves from "@/components/common/Leaves";

const ELFSIGHT_WIDGET_CLASS = "elfsight-app-84bcc358-65ab-4b54-b557-05fc8d4b2afe";

export default function FollowOurStory() {
  return (
    <section className="relative overflow-hidden bg-[#fff4d6] py-16">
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

        {/* Live Instagram feed */}
        <div className="mt-10 min-w-0 overflow-hidden rounded-2xl">
          <div className={ELFSIGHT_WIDGET_CLASS} data-elfsight-app-lazy />
        </div>
      </div>

      {/* Elfsight script, loads once after the page is ready */}
      <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
    </section>
  );
}