"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import FormField, { inputClass, inputStyle } from "@/components/common/FormField";
import {
  ArrowIcon,
  ChatIcon,
  MailIcon,
  PhoneIcon,
  UserIcon,
} from "@/components/common/icons";
import {
  STUDIO,
  WHATSAPP_LINK,
  contactInfo,
} from "@/data/contact";
import {
  contactDefaults,
  contactSchema,
  type ContactFormValues,
  type SubmitStatus,
} from "@/lib/validations/contact";
import { sendContactForm } from "@/lib/web3forms";

export default function ContactForm() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: contactDefaults,
    mode: "onTouched", // validate after the user leaves a field
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (values.botcheck) return; // bot

    setStatus("sending");
    setErrorMsg("");

    const result = await sendContactForm(values, STUDIO);

    if (result.ok) {
      reset();
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 5000);
    } else {
      setStatus("error");
      setErrorMsg(result.message ?? "Something went wrong.");
    }
  };

  return (
    <section
      id="contact-form"
      className="w-full scroll-mt-20 bg-[#fff1dc] px-5 py-14 md:px-10 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_auto_1.15fr] lg:gap-10">
        {/* ============ LEFT: Reach Out to Us ============ */}
        <div>
          <h2 className="text-center font-serif text-4xl font-bold italic leading-tight text-[#0b3d2e] sm:text-5xl lg:text-left">
            Reach Out <span className="text-[#c9962c]">to Us</span>
          </h2>

          <ul className="mt-8">
            {contactInfo.map(({ label, lines, href, Icon, external }, i) => (
              <li key={label}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-[#d4a62a] bg-gradient-to-b from-[#0f5a3f] to-[#06301f] text-[#f3d27a] shadow-[0_6px_14px_rgba(11,61,46,0.35)] transition group-hover:scale-105 sm:h-16 sm:w-16">
                    <Icon className="h-7 w-7 sm:h-8 sm:w-8" />
                  </span>

                  <span>
                    <span className="block text-lg font-bold text-[#0b3d2e] sm:text-xl">
                      {label}
                    </span>
                    {lines.map((l) => (
                      <span
                        key={l}
                        className="block break-words text-[15px] leading-snug text-[#33463f] sm:text-base"
                      >
                        {l}
                      </span>
                    ))}
                  </span>
                </a>

                {i < contactInfo.length - 1 && (
                  <div className="ml-[72px] h-px bg-gradient-to-r from-[#d4a62a] to-transparent sm:ml-20" />
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* vertical gold line (desktop only) */}
        <div className="hidden h-72 w-px bg-gradient-to-b from-transparent via-[#d4a62a] to-transparent lg:block" />

        {/* ============ RIGHT: Send us a Message ============ */}
        <div className="relative mt-4 rounded-[32px] bg-gradient-to-br from-[#f6d36b] via-[#b8862b] to-[#f6d36b] p-[3px] shadow-[0_18px_40px_rgba(70,45,0,0.3)] lg:mt-0">
          <div className="absolute -top-6 left-1/2 z-10 flex h-12 w-16 -translate-x-1/2 items-center justify-center rounded-xl bg-gradient-to-b from-[#f8dc82] to-[#d4a62a] text-[#0b3d2e] shadow-md">
            <MailIcon className="h-6 w-6" />
            <span className="absolute -bottom-1.5 h-3 w-3 rotate-45 bg-[#d4a62a]" />
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="rounded-[30px] bg-gradient-to-b from-[#0a4a30] to-[#062d1c] px-5 pb-8 pt-12 sm:px-8"
          >
            <h3 className="text-center font-serif text-3xl font-semibold italic text-[#fff4d6] sm:text-4xl">
              Send us a Message
            </h3>

            {/* spam trap: hidden from users */}
            <input
              type="checkbox"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              {...register("botcheck")}
            />

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <FormField id="name" label="Your Name" Icon={UserIcon} error={errors.name?.message}>
                <input
                  id="name"
                  autoComplete="name"
                  placeholder="Your Name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={inputClass(!!errors.name)}
                  style={inputStyle(!!errors.name)}
                  {...register("name")}
                />
              </FormField>

              <FormField id="phone" label="Phone Number" Icon={PhoneIcon} error={errors.phone?.message}>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="Phone Number"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={inputClass(!!errors.phone)}
                  style={inputStyle(!!errors.phone)}
                  {...register("phone")}
                />
              </FormField>

              <FormField
                id="email"
                label="Email Address"
                Icon={MailIcon}
                error={errors.email?.message}
                className="sm:col-span-2"
              >
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Email Address (optional)"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={inputClass(!!errors.email)}
                  style={inputStyle(!!errors.email)}
                  {...register("email")}
                />
              </FormField>

              <FormField
                id="message"
                label="Your Message"
                Icon={ChatIcon}
                iconAlign="top"
                error={errors.message?.message}
                className="sm:col-span-2"
              >
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Your Message"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${inputClass(!!errors.message)} resize-none rounded-3xl`}
                  style={inputStyle(!!errors.message)}
                  {...register("message")}
                />
              </FormField>
            </div>

            {/* Status messages */}
            {status === "sent" && (
              <p className="mt-5 rounded-2xl bg-[#25D366]/15 px-4 py-3 text-center text-sm font-semibold text-[#c8f5d6]">
                ✓ Thank you! Your message has been sent. We will contact you soon.
              </p>
            )}
            {status === "error" && (
              <p className="mt-5 rounded-2xl bg-[#c0553f]/20 px-4 py-3 text-center text-sm font-semibold text-[#ffd9d0]">
                {errorMsg}
              </p>
            )}

            {/* Send button */}
            <div className="mt-6 flex justify-center">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-[#f8dc82] to-[#d4a62a] px-10 py-3.5 text-base font-bold text-[#0b3d2e] shadow-[0_8px_18px_rgba(0,0,0,0.3)] transition hover:scale-[1.03] hover:brightness-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "sending" ? "Sending..." : status === "sent" ? "Sent ✓" : "Send Message"}
                {status === "idle" && <ArrowIcon className="h-5 w-5" />}
              </button>
            </div>

            {/* WhatsApp option */}
            <p className="mt-4 text-center text-xs" style={{ color: "#f3d27a" }}>
              Prefer chat?{" "}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold underline underline-offset-4"
                style={{ color: "#f3d27a" }}
              >
                Message us on WhatsApp
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}