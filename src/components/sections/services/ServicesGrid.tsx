import { services } from "@/data/services";
import ServiceCard from "@/components/common/ServiceCard";

export default function ServicesGrid() {
  return (
    <section className="px-6 pt-36 pb-24">
      <div className="text-center">
        <p className="text-sm font-semibold tracking-[0.25em] text-[#b8860b]">END-TO-END SOLUTIONS</p>
        <h1 className="mt-3 text-4xl font-bold text-[#0f3d2e] md:text-5xl">Our Services</h1>
        <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-[#b8860b]" />
      </div>

      <div className="mx-auto mt-14 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <ServiceCard key={s.slug} service={s} />
        ))}
      </div>
    </section>
  );
}