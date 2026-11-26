import { Service } from "@/types/service";
import { whatsappLink } from "@/lib/whatsapp";

export default function ServiceOverview({ service }: { service: Service }) {
  return (
    <section className="px-6 py-14 md:px-16">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_340px]">
        <div>
          <h2 className="text-3xl font-bold text-[#0f3d2e]">Overview</h2>
          <div className="mt-4 space-y-4 leading-relaxed text-[#4a4a3a]">
            {service.overview.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <h3 className="mt-10 text-2xl font-bold text-[#0f3d2e]">What We Cover</h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {service.covers.map((c) => (
              <span
                key={c}
                className="rounded-full border border-[#e6c066] bg-[#fffdf8] px-4 py-2 text-sm text-[#0f3d2e]"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-2xl border border-[#e6c066] bg-[#fffdf8] p-6">
            <h3 className="text-xl font-bold text-[#0f3d2e]">Key Benefits</h3>
            <ul className="mt-4 space-y-3">
              {service.benefits.map((b) => (
                <li key={b} className="flex gap-3 text-[#4a4a3a]">
                  <span className="text-[#b8860b]">✓</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#0f3d2e] p-6 text-center text-white">
            <h3 className="text-xl font-bold">Need Expert Advice?</h3>
            <p className="mt-2 text-sm text-white/80">Tell us your date, we will reply quickly.</p>
            <a
              href={whatsappLink(`Hi, I want to enquire about ${service.title}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block rounded-full bg-[#d4a63a] px-6 py-2.5 font-semibold text-[#0f3d2e] hover:bg-[#e6c066]"
            >
              Talk to Us
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}