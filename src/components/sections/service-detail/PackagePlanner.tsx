"use client";
import { useMemo, useState } from "react";
import { Service } from "@/types/service";
import { rupees } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { instagramDM } from "@/lib/instagram";

export default function PackagePlanner({ service }: { service: Service }) {
  const [pkgId, setPkgId] = useState(service.packages[0].id);
  const [addOnIds, setAddOnIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const pkg = service.packages.find((p) => p.id === pkgId) ?? service.packages[0];
  const chosen = service.addOns.filter((a) => addOnIds.includes(a.id));

  const total = useMemo(
    () => pkg.price + chosen.reduce((sum, a) => sum + (a.price ?? 0), 0),
    [pkg, chosen]
  );

  const toggle = (id: string) =>
    setAddOnIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const message = [
    `Hi Ponvizha Grand Studio, I want to book:`,
    ``,
    `Service: ${service.title}`,
    `Package: ${pkg.name} - ${rupees(pkg.price)}`,
    chosen.length
      ? `Add-ons:\n${chosen
          .map((a) => `- ${a.name} ${a.price ? rupees(a.price) : "(On Request)"}`)
          .join("\n")}`
      : `Add-ons: None`,
    ``,
    `Estimated Total: ${rupees(total)}`,
  ].join("\n");

  const sendInstagram = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      /* clipboard block aana kooda Instagram open aagum */
    }
    window.open(instagramDM, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="pricing" className="scroll-mt-24 px-6 py-14 md:px-16">
      {/* ---------- STEP 1: RADIO ---------- */}
      <div className="text-center">
        <p className="text-sm font-semibold tracking-[0.25em] text-[#b8860b]">STEP 1</p>
        <h2 className="mt-2 text-3xl font-bold text-[#0f3d2e] md:text-4xl">
          Choose Your {service.title} Package
        </h2>
      </div>

      <fieldset className="mx-auto mt-10 max-w-4xl">
        <legend className="sr-only">Select package</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {service.packages.map((p) => {
            const checked = p.id === pkgId;
            return (
              <label
                key={p.id}
                className={`relative flex cursor-pointer items-center gap-3 rounded-2xl border-2 px-5 py-4 transition ${
                  checked
                    ? "border-[#0f3d2e] bg-[#0f3d2e] text-white shadow-lg"
                    : "border-[#e6c066] bg-[#fffdf8] text-[#0f3d2e] hover:bg-[#fdf0cf]"
                }`}
              >
                <input
                  type="radio"
                  name="package"
                  value={p.id}
                  checked={checked}
                  onChange={() => setPkgId(p.id)}
                  className="sr-only"
                />
                {/* radio circle */}
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                    checked ? "border-[#d4a63a]" : "border-[#b8860b]"
                  }`}
                >
                  {checked && <span className="h-3 w-3 rounded-full bg-[#d4a63a]" />}
                </span>
                <span className="flex-1">
                  <span className="block font-bold">{p.name}</span>
                  <span className={`block text-sm ${checked ? "text-[#e6c066]" : "text-[#8a7a4a]"}`}>
                    {rupees(p.price)}
                  </span>
                </span>
                {p.badge && (
                  <span className="absolute -top-3 right-3 rounded-full bg-[#d4a63a] px-2.5 py-0.5 text-[10px] font-bold text-[#0f3d2e]">
                    {p.badge}
                  </span>
                )}
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* ---------- CARD + ADD-ONS ---------- */}
      <div className="mx-auto mt-12 grid max-w-6xl gap-8 lg:grid-cols-[400px_1fr]">
        {/* Selected package card (radio maarina content maarum) */}
        <div
          key={pkg.id}
          className="flex h-fit flex-col overflow-hidden rounded-t-[3rem] rounded-b-3xl border-[3px] border-[#d4a63a] bg-gradient-to-b from-[#fffdf5] to-[#fdf0cf] shadow-xl"
        >
          <div className="bg-[radial-gradient(circle_at_50%_0%,#14612e,#0b3d1e_70%)] px-6 pb-12 pt-8 text-center">
            <div className="text-5xl drop-shadow">{pkg.icon}</div>
            <h3 className="mt-3 font-serif text-3xl font-bold text-[#f5d76e]">{pkg.name}</h3>
            <p className="font-serif text-xl text-[#f5d76e]">Package</p>
          </div>

          <div className="-mt-7 flex justify-center">
            <div className="rounded-2xl border-2 border-[#b8860b] bg-gradient-to-b from-[#fde68a] via-[#e6b830] to-[#c99a1f] px-10 py-3 shadow-lg">
              <span className="font-serif text-3xl font-bold text-[#0f3d2e]">{rupees(pkg.price)}</span>
            </div>
          </div>

          <ul className="space-y-1 px-6 py-6">
            {pkg.features.map((f) => (
              <li
                key={f}
                className="flex items-center gap-3 border-b border-[#e6c066]/50 py-3 text-sm text-[#0f3d2e]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#d4a63a] bg-[#fdf0cf] text-sm font-bold text-[#0f3d2e]">
                  ✓
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        {/* Add-ons */}
        <div className="h-fit rounded-2xl border-2 border-[#e6c066] bg-[#fffdf8] p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold tracking-[0.25em] text-[#b8860b]">STEP 2</p>
              <h3 className="text-2xl font-bold text-[#0f3d2e]">Add-On Services</h3>
            </div>
            <span className="rounded-full bg-[#fdf0cf] px-3 py-1 text-xs text-[#0f3d2e]">
              {chosen.length} selected
            </span>
          </div>
          <p className="mt-1 text-sm text-[#5b5b4a]">Venumnaa mattum select pannunga.</p>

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

      {/* ---------- TOTAL BAR ---------- */}
      <div className="sticky bottom-4 z-20 mx-auto mt-10 max-w-6xl">
        <div className="flex flex-col gap-4 rounded-2xl bg-[#0f3d2e] p-5 text-white shadow-2xl lg:flex-row lg:items-center lg:justify-between">
          <div className="text-sm">
            <p className="font-semibold">
              {pkg.name} Package: {rupees(pkg.price)}
              {chosen.length > 0 && ` + ${chosen.length} add-on${chosen.length > 1 ? "s" : ""}`}
            </p>
            {chosen.length > 0 && (
              <p className="mt-1 text-white/70">{chosen.map((a) => a.name).join(", ")}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
            <div className="text-right">
              <p className="text-xs text-white/60">Estimated Total</p>
              <p className="text-3xl font-bold text-[#e6c066]">{rupees(total)}</p>
            </div>

            <div className="flex gap-3">
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white hover:bg-[#1ebe5b]"
              >
                WhatsApp
              </a>
              <button
                type="button"
                onClick={sendInstagram}
                className="rounded-full bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] px-5 py-3 font-semibold text-white hover:brightness-110"
              >
                {copied ? "Copied! Paste in DM" : "Instagram"}
              </button>
            </div>
          </div>
        </div>
        <p className="mt-2 text-center text-xs text-[#8a7a4a]">
          Add-on prices starting prices. Final quote on confirmation.
        </p>
      </div>
    </section>
  );
}