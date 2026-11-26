import Link from "next/link";
import { Service } from "@/types/service";
import { heroVideos } from "@/data/heroVideos";
import HeroVideoLoop from "./HeroVideoLoop";
// import Leaves from "@/components/common/Leaves";
// import EnquireButton from "@/components/common/EnquireButton";

export default function ServiceBanner({ service }: { service: Service }) {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden bg-[#0b3d1e] md:min-h-[90vh]">
      {/* Background: 4 videos loop */}
      <HeroVideoLoop videos={heroVideos} />

      {/* Leaves decoration */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {/* <Leaves /> */}
      </div>

      {/* Content */}
      <div className="relative z-20 mx-auto w-full max-w-6xl px-5 pb-24 pt-32 sm:px-6 md:px-16">
        <Link href="/services" className="text-sm text-white/70 hover:text-[#e6c066]">
          ← All Services
        </Link>

        <p className="mt-6 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-[#e6c066] sm:text-sm">
          <span className="h-px w-10 bg-[#e6c066]" />
          OUR SERVICE
        </p>

        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight text-white drop-shadow-lg sm:text-5xl md:text-7xl">
          {service.title}
        </h1>

        <p className="mt-4 font-serif text-lg italic text-[#e6c066] sm:text-2xl">
          {service.subtitle}
        </p>

        <p className="mt-4 max-w-xl text-base text-white/85 sm:text-lg">{service.description}</p>

        <span className="mt-5 inline-block rounded-full border border-[#d4a63a]/60 bg-[#0f3d2e]/60 px-4 py-1.5 text-sm font-semibold text-[#f5d76e] backdrop-blur">
          Packages from {service.startingPrice}
        </span>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#pricing"
            className="rounded-full bg-gradient-to-b from-[#fde68a] to-[#d4a63a] px-7 py-3.5 font-semibold text-[#0f3d2e] shadow-lg transition hover:brightness-105"
          >
            View Packages →
          </a>
          {/* <EnquireButton
            service={service.title}
            label="Enquire Now"
            className="!border !border-[#d4a63a] !bg-[#0f3d2e]/50 !px-7 !py-3.5 !text-[#f5d76e] hover:!bg-[#0f3d2e]"
          /> */}
        </div>
      </div>
    </section>
  );
}