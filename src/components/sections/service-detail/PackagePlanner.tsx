"use client";
import { useMemo, useState } from "react";
import { Service } from "@/types/service";
import { rupees } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";

export default function PackagePlanner({ service }: { service: Service }) {
  const [addOnIds, setAddOnIds] = useState<string[]>([]);

  const chosen = service.addOns.filter((a) => addOnIds.includes(a.id));
  const total = useMemo(
    () => service.basePrice + chosen.reduce((sum, a) => sum + (a.price ?? 0), 0),
    [service.basePrice, chosen]
  );

  const toggle = (id: string) =>
    setAddOnIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const message = [
    `Hi Ponvizha Grand Studio, I want to book:`,
    ``,
    `Service: ${service.title}`,
    `${service.packageName}: ${rupees(service.basePrice)}`,
    chosen.length
      ? `Add-ons:\n${chosen
          .map((a) => `- ${a.name} ${a.price ? rupees(a.price) : "(On Request)"}`)
          .join("\n")}`
      : `Add-ons: None`,
    ``,
    `Estimated Total: ${rupees(total)}`,
  ].join("\n");

  return (
    <section id="pricing" className="scroll-mt-24 px-6 py-14 md:px-16">
      <div className="text-center">
        <p className="text-sm font-semibold tracking-[0.25em] text-[#b8860b]">BUILD YOUR PACKAGE</p>
        <h2 className="mt-2 text-3xl font-bold text-[#0f3d2e] md:text-4xl">
          {service.title}: Pricing
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-[#5b5b4a]">
          Basic package-oda start pannunga, unga venumnaa extras mattum add pannunga.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl gap-8 lg:grid-cols-[420px_1fr]">
        {/* LEFT: Basic package */}
        <div className="space-y-6">
          <div className="overflow-hidden rounded-2xl border-2 border-[#e6c066] bg-[#fffdf8] shadow-lg">
            <div className="bg-[#0f3d2e] px-5 py-5 text-center text-white">
              <h3 className="text-2xl font-bold uppercase tracking-wide">{service.packageName}</h3>
              <p className="mt-1 text-4xl font-bold text-[#e6c066]">{rupees(service.basePrice)}</p>
            </div>

            <div className="p-5">
              <h4 className="font-bold text-[#0f3d2e]">✓ This will be included</h4>
              <ul className="mt-3 space-y-2">
                {service.covered.map((c) => (
                  <li key={c} className="flex gap-2 text-sm text-[#0f3d2e]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0f3d2e] text-xs text-white">
                      ✓
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e6c066] bg-white p-5">
            <h4 className="font-bold text-[#8a3b2e]">✕ This isn't covered</h4>
            <p className="mt-1 text-xs text-[#8a7a4a]">Click 'Add' if needed</p>

            <ul className="mt-3 space-y-2">
              {service.notCovered.map((n) => {
                const addOn = n.addOnId ? service.addOns.find((a) => a.id === n.addOnId) : undefined;
                const added = addOn ? addOnIds.includes(addOn.id) : false;
                return (
                  <li key={n.label} className="flex items-center justify-between gap-3 text-sm">
                    <span className={`flex gap-2 ${added ? "text-[#0f3d2e]" : "text-[#6b6b5a]"}`}>
                      <span className={added ? "text-[#0f3d2e]" : "text-[#c0553f]"}>
                        {added ? "✓" : "✕"}
                      </span>
                      {n.label}
                    </span>

                    {addOn ? (
                      <button
                        onClick={() => toggle(addOn.id)}
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition ${
                          added
                            ? "bg-[#0f3d2e] text-white"
                            : "border border-[#b8860b] text-[#b8860b] hover:bg-[#fdf0cf]"
                        }`}
                      >
                        {added ? "Added ✓" : "+ Add"}
                      </button>
                    ) : (
                      <span className="shrink-0 text-xs text-[#8a7a4a]">Ask us</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* RIGHT: Add-on list */}
        <div>
          <div className="rounded-2xl border-2 border-[#e6c066] bg-[#fffdf8] p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-[#0f3d2e]">Add-On Services</h3>
              <span className="rounded-full bg-[#fdf0cf] px-3 py-1 text-xs text-[#0f3d2e]">
                {chosen.length} selected
              </span>
            </div>

            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {service.addOns.map((a) => {
                const on = addOnIds.includes(a.id);
                return (
                  <li key={a.id}>
                    <button
                      onClick={() => toggle(a.id)}
                      aria-pressed={on}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-4 text-left transition ${
                        on
                          ? "border-[#0f3d2e] bg-[#0f3d2e] text-white shadow-md"
                          : "border-[#e6c066] bg-white text-[#0f3d2e] hover:-translate-y-0.5 hover:bg-[#fdf0cf]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs ${
                            on ? "border-[#d4a63a] bg-[#d4a63a] text-[#0f3d2e]" : "border-[#b8860b]"
                          }`}
                        >
                          {on ? "✓" : ""}
                        </span>
                        <span className="text-sm font-medium">{a.name}</span>
                      </span>
                      <span className="shrink-0 text-sm font-semibold">
                        {a.price ? `${rupees(a.price)}+` : "On Request"}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Total bar */}
      <div className="sticky bottom-4 z-20 mx-auto mt-10 max-w-6xl">
        <div className="flex flex-col gap-4 rounded-2xl bg-[#0f3d2e] p-5 text-white shadow-2xl md:flex-row md:items-center md:justify-between">
          <div className="text-sm">
            <p className="font-semibold">
              {service.packageName}: {rupees(service.basePrice)}
              {chosen.length > 0 && ` + ${chosen.length} add-on${chosen.length > 1 ? "s" : ""}`}
            </p>
            {chosen.length > 0 && (
              <p className="mt-1 text-white/70">{chosen.map((a) => a.name).join(", ")}</p>
            )}
          </div>

          <div className="flex items-center justify-between gap-5 md:justify-end">
            <div className="text-right">
              <p className="text-xs text-white/60">Estimated Total</p>
              <p className="text-3xl font-bold text-[#e6c066]">{rupees(total)}</p>
            </div>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white hover:bg-[#1ebe5b]"
            >
              Book on WhatsApp
            </a>
          </div>
        </div>
        <p className="mt-2 text-center text-xs text-[#8a7a4a]">
          Add-on prices starting prices. Final quote on confirmation.
        </p>
      </div>
    </section>
  );
}