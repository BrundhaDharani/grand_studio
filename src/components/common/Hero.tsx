// Common full-screen Hero used on EVERY page.
// It only displays data; the text and images live in src/data/heroes.ts

import Image from "next/image"; // Next.js optimized image
import Link from "next/link";   // Next.js link (fast page change)

// A button needs a text label and a link
type HeroButton = { label: string; href: string };

// All the values a page can send to this Hero
// The "?" means the value is optional
export type HeroProps = {
  image: string;          // background image path
  imageAlt: string;       // image description (for SEO)
  eyebrow?: string;       // small gold text above the title
  title: string;          // first line of the heading (white)
  gold?: string;          // second line of the heading (gold)
  subtitle?: string;      // paragraph below the heading
  primary?: HeroButton;   // main gold button
  secondary?: HeroButton; // second outlined button
  imagePosition?: string; // which part of the image to show
  tall?: boolean;         // not used now, kept so old data does not break
};

export default function Hero({
  image,
  imageAlt,
  eyebrow,
  title,
  gold,
  subtitle,
  primary,
  secondary,
  imagePosition = "center", // default: center of the image
}: HeroProps) {
  return (
    // min-h-screen = 100% of the screen height, w-full = 100% width
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black">

      {/* Background image: fill = cover the whole section */}
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority            // load this image first (it is at the top)
        sizes="100vw"
        className="object-cover"            // crop image to fill without stretching
        style={{ objectPosition: imagePosition }}
      />

      {/* Dark layer on top of the image so white text is easy to read */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

      {/* Text content, z-10 keeps it above the image and dark layer */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white">

        {/* Small gold text. Shown only if eyebrow is given */}
        {eyebrow && (
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber-400">
            {eyebrow}
          </p>
        )}

        {/* Main heading */}
        <h1 className="text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
          {title}
          {/* Gold part on a new line. Shown only if gold is given */}
          {gold && (
            <>
              <br />
              <span className="text-amber-400">{gold}</span>
            </>
          )}
        </h1>

        {/* Paragraph below the heading */}
        {subtitle && (
          <p className="mx-auto mt-6 max-w-2xl text-base text-neutral-200 md:text-lg">
            {subtitle}
          </p>
        )}

        {/* Buttons. Shown only if at least one button is given */}
        {(primary || secondary) && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {/* Gold filled button */}
            {primary && (
              <Link
                href={primary.href}
                className="rounded-full bg-amber-500 px-8 py-3 font-semibold text-black transition hover:bg-amber-400"
              >
                {primary.label}
              </Link>
            )}
            {/* White outlined button */}
            {secondary && (
              <Link
                href={secondary.href}
                className="rounded-full border border-white/70 px-8 py-3 font-semibold text-white transition hover:bg-white hover:text-black"
              >
                {secondary.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}