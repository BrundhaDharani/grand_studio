import Link from "next/link";
import { Service } from "@/types/service";

export default function ServiceBanner({ service }: { service: Service }) {
  return (
    <section className="bg-[#0f3d2e] bg-[radial-gradient(circle_at_20%_20%,rgba(212,166,58,0.18),transparent_50%)] px-6 pt-32 pb-16 md:px-16">
      <div className="mx-auto max-w-6xl">
        <Link href="/services" className="text-sm text-white/70 hover:text-white">
          ← All Services
        </Link>
        <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-4xl">
          {service.icon}
        </div>
        <h1 className="mt-4 text-4xl font-bold text-white md:text-6xl">{service.title}</h1>
        <p className="mt-3 text-lg text-white/80">{service.subtitle}</p>
        <span className="mt-5 inline-block rounded-full bg-[#d4a63a] px-4 py-1 text-sm font-semibold text-[#0f3d2e]">
          Packages from {service.startingPrice}
        </span>
      </div>
    </section>
  );
}