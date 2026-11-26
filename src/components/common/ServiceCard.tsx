import Link from "next/link";
import { Service } from "@/types/service";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col rounded-2xl bg-white p-8 shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(184,134,11,0.25)]"
    >
      {service.cardVideo ? (
        <div className="relative aspect-video overflow-hidden rounded-xl bg-[#fdf0cf]">
          <video
            src={service.cardVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fdf0cf] text-4xl">
          {service.icon}
        </div>
      )}

      <h3 className="mt-6 text-2xl font-bold text-[#0f3d2e] transition group-hover:text-[#b8860b]">
        {service.title}
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-[#5b5b4a]">{service.subtitle}</p>
      <p className="mt-4 text-sm text-[#8a7a4a]">Packages from {service.startingPrice}</p>
      <span className="mt-5 inline-flex items-center gap-2 font-semibold text-[#b8860b] transition-all group-hover:gap-3">
        Explore Service <span aria-hidden>→</span>
      </span>
    </Link>
  );
}